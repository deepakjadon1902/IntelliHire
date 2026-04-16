import {Job} from "../models/job.model.js";

const parseLooseNumber = (value) => {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
        const cleaned = value.replace(/,/g, "").trim().toLowerCase();
        if (cleaned === "fresher") return 0;
        const match = cleaned.match(/-?\d+(\.\d+)?/);
        if (match) return Number(match[0]);
    }
    return NaN;
};

const isBlank = (value) =>
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "");

export const postJob = async (req,res) => {
    try {
        const {title, description, requirements, salary, location, jobType, experience, position, companyId} = req.body;
        const userId = req.id;
        const requirementsMissing = Array.isArray(requirements)
            ? requirements.length === 0
            : isBlank(requirements);

        if (
            isBlank(title) ||
            isBlank(description) ||
            requirementsMissing ||
            isBlank(salary) ||
            isBlank(location) ||
            isBlank(jobType) ||
            isBlank(experience) ||
            isBlank(companyId)
        ){
            return res.status(400).json({
                message:"Somthing is missing",
                success:false
            })
        }
        const salaryNum = parseLooseNumber(salary);
        const experienceNum = parseLooseNumber(experience);
        const positionNum = parseLooseNumber(position);
        if (!Number.isFinite(salaryNum) || !Number.isFinite(experienceNum) || !Number.isFinite(positionNum) || positionNum <= 0) {
            return res.status(400).json({
                message: "Enter valid values. Examples: salary `6` or `6 LPA`, experience `2+ years` or `fresher`, position `3`.",
                success: false
            });
        }
        const requirementsArray = Array.isArray(requirements)
            ? requirements
            : requirements.split(",").map((item) => item.trim()).filter(Boolean);
        const job = await Job.create({
            title,
            description,
            requirements: requirementsArray,
            salary: salaryNum,
            location,
            jobType,
            experienceLevel: experienceNum,
            position: positionNum,
            company:companyId,
            created_by:userId
        })
        return res.status(201).json({
            message: " new job create successfully",
            job,
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to create job",
            success: false
        });
    }
}

export const getAllJobs = async (req, res) => {
try {
    const keyword = req.query.keyword || "";
    const query = {
        $or : [
            {title : {$regex:keyword, $options:"i"}},
            {description : {$regex:keyword, $options:"i"}},
        ]
    }
    const jobs = await Job.find(query).populate({
        path:"company"
    }).sort({createdAt:-1});
    if(!jobs){
        return res.status(404).json({
            message: "Jobs are not found",
            success: false
        })
    }
    return res.status(200).json({
        jobs,
        success:true
    })
} catch (error) {
    console.log(error);
    return res.status(500).json({
        message: "Failed to fetch jobs",
        success: false
    });
}
}

export const getJobById = async(req,res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId)
            .populate({
                path: "application",
                select: "applicant",
                options: { sort: { createdAt: -1 } }
            })
            .populate({ path: "company" })
            .populate({ path: "created_by", select: "fullname email phoneNumber" });
        if(!job){
            return res.status(404).json({
                message:"Job not found",
                success: false
            });
        }
        const jobData = job.toObject({ virtuals: true });
        return res.status(200).json({job: jobData, success:true});

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Failed to fetch job details",
            success: false
        });
    }
}
// For recruiter
export const getAdminJobs = async (req,res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId })
            .populate({ path: "company" })
            .sort({ createdAt: -1 });
        if(!jobs){
            return res.status(200).json({
                message: "Jobs are not found",
                success: false
            })
        }
        return res.status(200).json({
            jobs,
            success:true
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Failed to fetch admin jobs",
            success: false
        });
    }
}

export const updateJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const userId = req.id;
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId
        } = req.body;

        const requirementsMissing = Array.isArray(requirements)
            ? requirements.length === 0
            : isBlank(requirements);

        if (
            isBlank(title) ||
            isBlank(description) ||
            requirementsMissing ||
            isBlank(salary) ||
            isBlank(location) ||
            isBlank(jobType) ||
            isBlank(experience) ||
            position === undefined ||
            position === null
        ) {
            return res.status(400).json({
                message: "Somthing is missing",
                success: false
            });
        }
        const salaryNum = parseLooseNumber(salary);
        const experienceNum = parseLooseNumber(experience);
        const positionNum = parseLooseNumber(position);
        if (!Number.isFinite(salaryNum) || !Number.isFinite(experienceNum) || !Number.isFinite(positionNum) || positionNum <= 0) {
            return res.status(400).json({
                message: "Enter valid values. Examples: salary `6` or `6 LPA`, experience `2+ years` or `fresher`, position `3`.",
                success: false
            });
        }

        const job = await Job.findOne({ _id: jobId, created_by: userId });
        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false
            });
        }

        const requirementsArray = Array.isArray(requirements)
            ? requirements
            : requirements.split(",").map((item) => item.trim()).filter(Boolean);

        job.title = title;
        job.description = description;
        job.requirements = requirementsArray;
        job.salary = salaryNum;
        job.location = location;
        job.jobType = jobType;
        job.experienceLevel = experienceNum;
        job.position = positionNum;
        job.company = companyId || job.company;

        await job.save();
        return res.status(200).json({
            message: "Job updated successfully",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update job",
            success: false
        });
    }
}
