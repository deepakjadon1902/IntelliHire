import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { extractResumeText } from "../utils/resumeParser.js";
import { extractResumeInsights } from "../utils/resumeInsights.js";
import { Job } from "../models/job.model.js";
import mongoose from "mongoose";
import { Readable } from "stream";
import { OAuth2Client } from "google-auth-library";

const getGoogleClient = () => {
    const googleClientId = process.env.GOOGLE_CLIENT_ID;
    const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const googleRedirectUri = process.env.GOOGLE_REDIRECT_URI;
    if (!googleClientId || !googleClientSecret || !googleRedirectUri) return null;
    return new OAuth2Client(googleClientId, googleClientSecret, googleRedirectUri);
};

const getClientUrl = () => process.env.CLIENT_URL || "http://localhost:5173";

const issueAuthCookie = (res, userId) => {
    const tokenData = { userId };
    const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: "1d" });
    const isProd = process.env.NODE_ENV === "production";
    return res.cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        // Cross-site cookies (Render -> Vercel) need SameSite=None + Secure in production.
        sameSite: isProd ? "none" : "lax",
        secure: isProd
    });
};
export const register = async (req,res) =>{
    try{
        const {fullname, email, phoneNumber, password} = req.body;
        const role = req.body?.role?.trim();
        if(!fullname || !email || !phoneNumber || !password || !role){
            return res.status(400).json({
                message:"Something is missing",
                success:false
            });
        }
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                message: user.authProvider === "google"
                    ? "Account exists with Google. Please continue with Google sign-in."
                    : "User already exist with this email.",
                success:false,
            })
        }
        const hashedPassword = await bcrypt.hash(password,10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password:hashedPassword,
            role,
            authProvider: "local"
        });

        return res.status(201).json({
            message:"Account created successfully",
            success:true
        })
    } catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Failed to register user",
            success: false
        });
    }
}



export const login = async(req,res) => {
    try{
        const {email, password} = req.body;
        const role = req.body?.role?.trim();
        if( !email || !password || !role){
            return res.status(400).json({
                message:"Something is missing",
                success:false
            });
        }
        let user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message : "Incorrect email or password",
                success : false
            })
        }
        if (user.authProvider === "google") {
            return res.status(400).json({
                message: "This account uses Google sign-in. Please continue with Google.",
                success: false
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                message: "Incorrect email or password",
                success: false,
            })
        }

        if( role != user.role){
            return res.status(400).json({
                message:"Account doesn't exit with current role",
                success:false
            })
        }

        user = {
            _id : user._id,
            fullname:user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile:user.profile
        }

        return issueAuthCookie(res, user._id).status(200).json({
            message:'Welcome back '+user.fullname,
            user,
            success:true
        })
    } catch(error){
        console.log(error)
        return res.status(500).json({
            message: "Failed to login",
            success: false
        });
    }
}

export const logout = async (req,res) => {
    try{
        const isProd = process.env.NODE_ENV === "production";
        return res
          .status(200)
          .cookie("token", "", {
            maxAge: 0,
            httpOnly: true,
            sameSite: isProd ? "none" : "lax",
            secure: isProd
          })
          .json({
            message:"Logged out successfully",
            success:true
        })
    }catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Failed to logout",
            success: false
        });
    }
}

export const getMe = async (req, res) => {
    try {
        let user = await User.findById(req.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            })
        }
        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        };
        return res.status(200).json({
            user,
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch user",
            success: false
        });
    }
}

export const toggleSavedJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        if (!jobId) {
            return res.status(400).json({ message: "Job id is required", success: false });
        }
        const user = await User.findById(req.id);
        if (!user) {
            return res.status(404).json({ message: "User not found", success: false });
        }
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ message: "Job not found", success: false });
        }

        if (!user.profile) user.profile = {};
        if (!Array.isArray(user.profile.savedJobs)) user.profile.savedJobs = [];

        const exists = user.profile.savedJobs.some((id) => id.toString() === jobId);
        if (exists) {
            user.profile.savedJobs = user.profile.savedJobs.filter((id) => id.toString() !== jobId);
        } else {
            user.profile.savedJobs.push(jobId);
        }

        await user.save();

        return res.status(200).json({
            message: exists ? "Removed from saved jobs" : "Saved for later",
            success: true,
            user: {
                _id: user._id,
                fullname: user.fullname,
                email: user.email,
                phoneNumber: user.phoneNumber,
                role: user.role,
                profile: user.profile
            }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Failed to update saved jobs", success: false });
    }
};

export const getSavedJobs = async (req, res) => {
    try {
        const user = await User.findById(req.id).populate({
            path: "profile.savedJobs",
            populate: { path: "company" }
        });
        if (!user) {
            return res.status(404).json({ message: "User not found", success: false });
        }
        const savedJobs = user?.profile?.savedJobs || [];
        return res.status(200).json({ success: true, jobs: savedJobs });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Failed to fetch saved jobs", success: false });
    }
};

const parseGoogleState = (state) => {
    try {
        const decoded = Buffer.from(state, "base64url").toString("utf8");
        return JSON.parse(decoded);
    } catch {
        return null;
    }
};

export const startGoogleAuth = (req, res) => {
    const role = req.query?.role?.trim();
    if (!role) {
        return res.status(400).json({
            message: "Role is required",
            success: false
        });
    }
    const googleClient = getGoogleClient();
    if (!googleClient) {
        return res.status(500).json({
            message: "Google OAuth is not configured",
            success: false
        });
    }
    const state = Buffer.from(JSON.stringify({ role, ts: Date.now() })).toString("base64url");
    const authUrl = googleClient.generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: ["openid", "email", "profile"],
        state
    });
    return res.redirect(authUrl);
};

export const googleAuthCallback = async (req, res) => {
    const clientUrl = getClientUrl();
    const redirectWithError = (message) =>
        res.redirect(`${clientUrl}/auth/google/callback?error=${encodeURIComponent(message)}`);
    try {
        const googleClient = getGoogleClient();
        if (!googleClient) {
            return redirectWithError("Google OAuth is not configured.");
        }
        const { code, state } = req.query || {};
        if (!code || !state) {
            return redirectWithError("Missing Google authorization response.");
        }
        const parsedState = parseGoogleState(state);
        const role = parsedState?.role?.trim();
        if (!role) {
            return redirectWithError("Role is required to continue.");
        }

        const { tokens } = await googleClient.getToken(code);
        const idToken = tokens?.id_token;
        if (!idToken) {
            return redirectWithError("Missing Google ID token.");
        }

        const ticket = await googleClient.verifyIdToken({
            idToken,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const payload = ticket.getPayload();
        const email = payload?.email;
        const googleId = payload?.sub;
        if (!email || !googleId) {
            return redirectWithError("Unable to read Google profile.");
        }

        let user = await User.findOne({ email });
        if (user && user.role !== role) {
            return redirectWithError("Account role mismatch. Choose the correct role.");
        }

        if (!user) {
            user = await User.create({
                fullname: payload?.name || email.split("@")[0],
                email,
                role,
                authProvider: "google",
                googleId,
                profile: {
                    profilePhoto: payload?.picture || ""
                }
            });
        } else {
            let changed = false;
            if (!user.authProvider || user.authProvider === "local") {
                user.authProvider = "google";
                changed = true;
            }
            if (!user.googleId) {
                user.googleId = googleId;
                changed = true;
            }
            if (payload?.picture && !user.profile?.profilePhoto) {
                if (!user.profile) user.profile = {};
                user.profile.profilePhoto = payload.picture;
                changed = true;
            }
            if (changed) await user.save();
        }

        return issueAuthCookie(res, user._id).redirect(`${clientUrl}/auth/google/callback?success=1`);
    } catch (error) {
        console.log(error);
        return redirectWithError("Google sign-in failed.");
    }
};

export const updateProfile = async(req,res) =>{
    try{
        const{fullname, email, phoneNumber, bio, skills, strengths, weakness, feedback} = req.body;
        const resumeFile = req.files?.resume?.[0];
        const profilePhotoFile = req.files?.profilePhoto?.[0];

        let skillsArray;
        if(skills){
            skillsArray = skills.split(",").map((skill) => skill.trim()).filter(Boolean);
        }
        const userId = req.id; // middleware authentication
        let user = await User.findById(userId);

        if(!user){
            return res.status(400).json({
                message:"User not found",
                success:false
            })
        }
        if (!user.profile) {
            user.profile = {};
        }

        // upadaing data
        if(fullname)user.fullname = fullname.trim()
        if(email)user.email = email.trim()
        if(phoneNumber){
            const parsedPhone = Number(phoneNumber);
            if (Number.isFinite(parsedPhone)) {
                user.phoneNumber = parsedPhone;
            }
        }
        if(skills)user.profile.skills = skillsArray
        if(bio !== undefined)user.profile.bio = bio
        if(strengths !== undefined)user.profile.strengths = strengths
        if(weakness !== undefined)user.profile.weakness = weakness
        if(feedback !== undefined)user.profile.feedback = feedback

        let resumeBuffer = null;
        if(resumeFile?.buffer){
            const db = mongoose.connection.db;
            if(!db){
                return res.status(500).json({
                    message:"Database not initialized",
                    success:false
                })
            }
            const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "resumes" });
            const uploadStream = bucket.openUploadStream(resumeFile.originalname, {
                contentType: resumeFile.mimetype,
                metadata: { applicantId: userId, source: "profile" }
            });
            const readable = Readable.from(resumeFile.buffer);
            await new Promise((resolve, reject) => {
                readable.pipe(uploadStream).on("error", reject).on("finish", resolve);
            });
            user.profile.resumeFileId = uploadStream.id;
            user.profile.resumeOriginalName = resumeFile.originalname;
            user.profile.resume = "";
            resumeBuffer = resumeFile.buffer;
        }
        if(profilePhotoFile?.buffer){
            user.profile.profilePhoto = `data:${profilePhotoFile.mimetype};base64,${profilePhotoFile.buffer.toString("base64")}`;
        }


        await user.save();

        user = {
            _id : user._id,
            fullname:user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile:user.profile
        }

        const responseUser = {
            _id : user._id,
            fullname:user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile:user.profile
        }

        if (resumeBuffer) {
            setImmediate(async () => {
                try {
                    const resumeText = await extractResumeText({
                        buffer: resumeBuffer,
                        mimetype: resumeFile?.mimetype,
                        originalname: resumeFile?.originalname
                    });
                    const insights = extractResumeInsights(resumeText);
                    const update = {};
                    if (insights.skills?.length) update["profile.skills"] = insights.skills;
                    if (insights.skillLevels?.length) update["profile.skillLevels"] = insights.skillLevels;
                    if (insights.experience) update["profile.experience"] = insights.experience;
                    if (insights.strengths) update["profile.strengths"] = insights.strengths;
                    if (insights.weakness) update["profile.weakness"] = insights.weakness;
                    if (insights.feedback) update["profile.feedback"] = insights.feedback;
                    if (Object.keys(update).length) {
                        await User.findByIdAndUpdate(userId, update, { new: false });
                    }
                } catch (err) {
                    console.error("Resume parsing failed", err);
                }
            });
        }

        return res.status(200).json({
            message:"Profile updated successfully",
            user: responseUser,
            success : true
        })

    }catch(error){
        console.log(error);
        if (error?.code === 11000) {
            return res.status(400).json({
                message: "Email already in use",
                success: false
            });
        }
        if (error?.name === "ValidationError") {
            return res.status(400).json({
                message: error.message || "Validation failed",
                success: false
            });
        }
        return res.status(500).json({
            message: error?.message || "Failed to update profile",
            success: false
        });
    }
}

export const downloadUserResume = async (req, res) => {
    try {
        const { fileId } = req.params;
        if (!fileId) {
            return res.status(400).json({ message: "fileId is required", success: false });
        }
        const db = mongoose.connection.db;
        if(!db){
            return res.status(500).json({ message: "Database not initialized", success:false });
        }
        const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "resumes" });
        const _id = new mongoose.Types.ObjectId(fileId);
        const files = await bucket.find({ _id }).toArray();
        if (!files || files.length === 0) {
            return res.status(404).json({ message: "File not found", success: false });
        }
        const file = files[0];
        const fallbackType = file?.filename?.toLowerCase().endsWith(".pdf") ? "application/pdf" : "application/octet-stream";
        res.setHeader("Content-Type", file.contentType || fallbackType);
        res.setHeader("Content-Disposition", `inline; filename="${encodeURIComponent(file.filename)}"`);
        res.setHeader("Cache-Control", "no-store");
        const downloadStream = bucket.openDownloadStream(_id);
        downloadStream.on("error", () => res.status(500).end());
        downloadStream.pipe(res);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", success:false });
    }
}

export const downloadMyResume = async (req, res) => {
    try {
        const user = await User.findById(req.id).select("profile.resumeFileId profile.resumeOriginalName");
        const fileId = user?.profile?.resumeFileId;
        if (!fileId) {
            return res.status(404).json({ message: "Resume not found", success: false });
        }
        const db = mongoose.connection.db;
        if(!db){
            return res.status(500).json({ message: "Database not initialized", success:false });
        }
        const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "resumes" });
        const _id = new mongoose.Types.ObjectId(fileId);
        const files = await bucket.find({ _id }).toArray();
        if (!files?.length) {
            return res.status(404).json({ message: "Resume file not found", success: false });
        }
        const file = files[0];
        const fallbackType = file?.filename?.toLowerCase().endsWith(".pdf") ? "application/pdf" : "application/octet-stream";
        res.setHeader("Content-Type", file.contentType || fallbackType);
        res.setHeader("Content-Disposition", `inline; filename="${encodeURIComponent(file.filename || user?.profile?.resumeOriginalName || "resume")}"`);
        res.setHeader("Cache-Control", "no-store");
        const downloadStream = bucket.openDownloadStream(_id);
        downloadStream.on("error", () => res.status(500).end());
        downloadStream.pipe(res);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", success:false });
    }
}
