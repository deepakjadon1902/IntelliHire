import dotenv from "dotenv";
import { spawn } from "child_process";

dotenv.config();

const GEMINI_CLI_COMMAND = process.env.GEMINI_CLI_COMMAND || "gemini";
const GEMINI_ATS_MODEL = process.env.GEMINI_ATS_MODEL || "gemini-1.5-flash";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_API_BASE_URL =
  process.env.GEMINI_API_BASE_URL || "https://generativelanguage.googleapis.com/v1beta";
const GEMINI_CLI_ARGS = process.env.GEMINI_CLI_ARGS
  ? process.env.GEMINI_CLI_ARGS.split(/\s+/).filter(Boolean)
  : [];

const buildPrompt = (job, applicant = {}, applicationInput = {}, resumeText = "") => {
  const requirements = Array.isArray(job?.requirements)
    ? job.requirements.join(", ")
    : job?.requirements || "";
  const applicantSkills = Array.isArray(applicant?.profile?.skills)
    ? applicant.profile.skills.join(", ")
    : applicant?.profile?.skills || "";

  const resumeSnippet =
    typeof resumeText === "string" && resumeText.length
      ? resumeText.slice(0, 2000)
      : "";

  return `You are an Applicant Tracking System that scores how well a candidate matches a job.
Return ONLY valid minified JSON.
Schema:
{"score":87,"explanation":"short reasoning","breakdown":{"matchedSkills":["React","Node.js"],"missingSkills":["Kafka"],"projectHighlights":["Built X..."],"researchHighlights":["Paper on Y..."],"experienceFit":"Short sentence on experience match","keywordCoverage":0.62}}
Rules:
- score must be an integer between 0 and 100.
- explanation must be <= 60 words and reference specific overlaps.
- breakdown fields should be concise, max 6 items in each list.
- keywordCoverage is a number between 0 and 1.
- consider role requirements, skills, experience, projects, research/papers, and cover letter quality.
- prioritize information from the resume extract when available.

Job Details:
Title: ${job?.title || ""}
Description: ${job?.description || ""}
Requirements: ${requirements}

Candidate Info:
Name: ${applicationInput?.fullName || applicant?.fullname || ""}
Email: ${applicationInput?.email || applicant?.email || ""}
Phone: ${applicationInput?.phoneNumber || applicant?.phoneNumber || ""}
Profile Bio: ${applicant?.profile?.bio || ""}
Profile Skills: ${applicantSkills}
Cover Letter: ${applicationInput?.coverLetter || ""}
Resume Extract (trimmed): ${resumeSnippet || "Not provided"}
`;
};

const extractJson = (text = "") => {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch (error) {
    return null;
  }
};

const sanitizeCommand = (command) =>
  typeof command === "string" ? command.trim().replace(/^["']+|["']+$/g, "") : command;

const tokenize = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2);

const extractHighlights = (resumeText = "", keywords = []) => {
  if (!resumeText) return [];
  const lines = resumeText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 10);

  const matches = [];
  for (const line of lines) {
    const lower = line.toLowerCase();
    if (keywords.some((kw) => lower.includes(kw))) {
      matches.push(line);
    }
    if (matches.length >= 6) break;
  }
  return matches;
};

const buildHeuristicInsights = ({ job, applicant, applicationInput, resumeText }) => {
  const requirements = Array.isArray(job?.requirements) ? job.requirements.join(" ") : job?.requirements || "";
  const jobCorpus = [job?.title, job?.description, requirements].filter(Boolean).join(" ");
  const candidateCorpus = [
    applicant?.fullname,
    applicant?.profile?.bio,
    Array.isArray(applicant?.profile?.skills) ? applicant.profile.skills.join(" ") : applicant?.profile?.skills,
    applicationInput?.coverLetter,
    resumeText,
  ]
    .filter(Boolean)
    .join(" ");

  const reqTokens = [...new Set(tokenize(jobCorpus))];
  const candTokens = tokenize(candidateCorpus);
  const candSet = new Set(candTokens);
  const overlap = reqTokens.filter((token) => candSet.has(token));
  const missing = reqTokens.filter((token) => !candSet.has(token));
  const coverage = reqTokens.length ? overlap.length / reqTokens.length : 0;

  const baseScore = 35;
  const score = Math.max(0, Math.min(100, Math.round(baseScore + coverage * 65)));
  const topKeywords = overlap.slice(0, 5).join(", ");
  const fallbackExplanation = overlap.length
    ? `Matched keywords: ${topKeywords}. Auto-scored from resume/cover letter overlap.`
    : "No strong keyword overlap found. Auto-scored from available resume and profile text.";

  const projectHighlights = extractHighlights(resumeText, ["project", "built", "developed", "implemented", "shipped"]);
  const researchHighlights = extractHighlights(resumeText, ["research", "paper", "publication", "journal", "conference"]);

  return {
    score,
    explanation: fallbackExplanation.slice(0, 180),
    breakdown: {
      matchedSkills: overlap.slice(0, 6),
      missingSkills: missing.slice(0, 6),
      projectHighlights: projectHighlights.slice(0, 4),
      researchHighlights: researchHighlights.slice(0, 3),
      experienceFit: overlap.length ? "Relevant keywords present in resume/profile." : "Limited keyword overlap with job requirements.",
      keywordCoverage: Number(coverage.toFixed(2)),
    },
  };
};

const runGeminiCli = (prompt) => {
  return new Promise((resolve, reject) => {
    const args = [];
    if (GEMINI_ATS_MODEL) {
      args.push("-m", GEMINI_ATS_MODEL);
    }
    args.push(...GEMINI_CLI_ARGS);
    const executable = sanitizeCommand(GEMINI_CLI_COMMAND);

    let child;
    const spawnOptions = { env: process.env, windowsHide: true };
    if (process.platform === "win32") {
      child = spawn(executable, args, { ...spawnOptions, shell: true });
    } else {
      child = spawn(executable, args, spawnOptions);
    }
    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (data) => {
      stdout += data.toString();
    });
    child.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    child.on("error", (err) => reject(err));

    child.on("close", (code) => {
      if (code !== 0) {
        const error = new Error(`Gemini CLI exited with code ${code}`);
        error.stdout = stdout;
        error.stderr = stderr;
        return reject(error);
      }
      const cleaned = stdout.replace(/^Loaded cached credentials\.?\s*/i, "").trim();
      resolve(cleaned);
    });

    child.stdin.write(prompt);
    child.stdin.end();
  });
};

const normalizeModelName = (model = "") => {
  if (!model) return "models/gemini-1.5-flash";
  return model.startsWith("models/") ? model : `models/${model}`;
};

const runGeminiApi = async (prompt) => {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  if (typeof fetch !== "function") {
    throw new Error("Global fetch is not available in this Node version");
  }
  const model = normalizeModelName(GEMINI_ATS_MODEL);
  const url = `${GEMINI_API_BASE_URL}/${model}:generateContent?key=${encodeURIComponent(
    GEMINI_API_KEY
  )}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 512,
      },
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${body}`);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const text = parts.map((part) => part?.text).filter(Boolean).join("");
  if (!text) {
    throw new Error("Empty Gemini API response");
  }
  return text.trim();
};

export const generateAtsInsights = async ({ job, applicant, applicationInput, resumeText }) => {
  try {
    const prompt = buildPrompt(job, applicant, applicationInput, resumeText);
    const raw = GEMINI_API_KEY ? await runGeminiApi(prompt) : await runGeminiCli(prompt);
    const parsed = extractJson(raw);
    if (!parsed) {
      console.error("Unable to parse ATS response", raw);
      return buildHeuristicInsights({ job, applicant, applicationInput, resumeText });
    }
    const atsScore = Number(parsed.score);
    const atsExplanation = typeof parsed.explanation === "string" ? parsed.explanation.trim() : "";
    const breakdown = parsed.breakdown && typeof parsed.breakdown === "object" ? parsed.breakdown : undefined;
    return {
      score: Number.isFinite(atsScore) ? Math.max(0, Math.min(100, Math.round(atsScore))) : undefined,
      explanation: atsExplanation,
      breakdown,
    };
  } catch (error) {
    console.error("ATS scoring error", error);
    return buildHeuristicInsights({ job, applicant, applicationInput, resumeText });
  }
};
