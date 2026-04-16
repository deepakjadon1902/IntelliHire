const KNOWN_SKILLS = [
  "javascript", "typescript", "react", "next.js", "node.js", "express", "mongodb", "mysql",
  "postgresql", "python", "java", "c++", "c#", "html", "css", "tailwind", "redux",
  "aws", "docker", "kubernetes", "rest api", "graphql", "git", "github", "figma",
  "machine learning", "data analysis", "excel", "power bi", "tableau", "django",
];

const normalize = (text = "") => text.toLowerCase().replace(/\s+/g, " ").trim();

const sentenceCase = (value = "") => value.charAt(0).toUpperCase() + value.slice(1);

const unique = (arr = []) => [...new Set(arr)];

const escapeRegExp = (value = "") => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const skillContextKeywords = [
  "project", "projects", "experience", "worked", "built", "developed",
  "responsibilities", "role", "roles", "intern", "internship", "production"
];

const detectSkillLevel = ({ mentions, contextHits, years, overallYears }) => {
  let score = 0;
  score += Math.min(2, mentions || 0);
  if (contextHits) score += 2;
  if (years >= 5) score += 4;
  else if (years >= 3) score += 3;
  else if (years >= 1) score += 2;
  else if (overallYears >= 5) score += 2;
  else if (overallYears >= 3) score += 1;

  if (years >= 5 || score >= 6) return "Expert";
  if (years >= 3 || score >= 4) return "Advanced";
  if (years >= 1 || score >= 2) return "Intermediate";
  return "Beginner";
};

export const extractResumeInsights = (resumeText = "") => {
  const text = normalize(resumeText);
  if (!text) {
    return {
      skills: [],
      experience: "Not clearly mentioned",
      strengths: "Not clearly mentioned",
      weakness: "Not clearly mentioned",
      feedback: "Upload a clearer resume for better extraction.",
    };
  }

  const rawMatchedSkills = unique(
    KNOWN_SKILLS.filter((skill) => text.includes(skill))
  );

  const years = [...text.matchAll(/(\d{1,2})\s*\+?\s*(years|yrs|year)/g)].map((m) => Number(m[1]));
  const maxYears = years.length ? Math.max(...years) : null;

  const skillLevels = rawMatchedSkills.map((skill) => {
    const skillRegex = new RegExp(`\\b${escapeRegExp(skill)}\\b`, "g");
    const mentions = (text.match(skillRegex) || []).length;

    let contextHits = 0;
    let match;
    while ((match = skillRegex.exec(text)) !== null) {
      const start = Math.max(0, match.index - 80);
      const end = Math.min(text.length, match.index + 120);
      const window = text.slice(start, end);
      if (skillContextKeywords.some((kw) => window.includes(kw))) {
        contextHits += 1;
      }
    }

    const yearsRegex = new RegExp(
      `(\\d{1,2})\\s*\\+?\\s*(years|yrs|year)[^\\n\\.]{0,40}\\b${escapeRegExp(skill)}\\b|\\b${escapeRegExp(skill)}\\b[^\\n\\.]{0,40}(\\d{1,2})\\s*\\+?\\s*(years|yrs|year)`,
      "gi"
    );
    let skillYears = null;
    let yearMatch;
    while ((yearMatch = yearsRegex.exec(text)) !== null) {
      const y = Number(yearMatch[1] || yearMatch[3]);
      if (!Number.isNaN(y)) {
        skillYears = skillYears === null ? y : Math.max(skillYears, y);
      }
    }

    const level = detectSkillLevel({
      mentions,
      contextHits,
      years: skillYears || 0,
      overallYears: maxYears || 0
    });

    return {
      name: sentenceCase(skill),
      level,
      years: skillYears || undefined,
      mentions
    };
  });

  const matchedSkills = skillLevels.map((skill) => skill.name);

  const experience = maxYears ? `${maxYears}+ years` : text.includes("fresher") ? "Fresher" : "Not clearly mentioned";

  const strengthTokens = [
    { key: "leadership", label: "Leadership" },
    { key: "communication", label: "Communication" },
    { key: "problem solving", label: "Problem Solving" },
    { key: "team", label: "Teamwork" },
    { key: "ownership", label: "Ownership" },
    { key: "adaptability", label: "Adaptability" },
    { key: "analytical", label: "Analytical Thinking" },
  ];
  const detectedStrengths = strengthTokens
    .filter((item) => text.includes(item.key))
    .map((item) => item.label);
  const strengths = detectedStrengths.length
    ? unique(detectedStrengths).slice(0, 4).join(", ")
    : "Technical execution and delivery focus";

  let weakness = "Not clearly mentioned";
  const weaknessMatch =
    text.match(/weakness(?:es)?\s*[:\-]\s*([^.]{3,120})/) ||
    text.match(/improv(?:e|ement)\s*[:\-]\s*([^.]{3,120})/);
  if (weaknessMatch?.[1]) {
    weakness = sentenceCase(weaknessMatch[1].trim());
  } else if (maxYears && maxYears <= 2) {
    weakness = "Limited industry experience";
  }

  const feedbackParts = [];
  if (matchedSkills.length) feedbackParts.push(`Strong technical stack: ${matchedSkills.slice(0, 5).join(", ")}`);
  if (experience !== "Not clearly mentioned") feedbackParts.push(`Experience level: ${experience}`);
  if (!matchedSkills.length) feedbackParts.push("Add explicit technology keywords in the resume.");
  const feedback = feedbackParts.join(". ").slice(0, 220);

  return {
    skills: matchedSkills,
    skillLevels,
    experience,
    strengths,
    weakness,
    feedback,
  };
};
