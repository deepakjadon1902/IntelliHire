import { Company } from "../models/company.model.js";
export const registerCompany = async(req,res) =>{
    try {
        const companyName = req.body?.companyName?.trim();
        if(!companyName){
            return res.status(400).json({
                message:"Comapny name is required",
                success:false
            })
        }
        let company = await Company.findOne({name:companyName});
        if(company){
            return res.status(400).json({
                message: "You cant register same company",
                success:false
            })
        }
        company = await Company.create({
            name:companyName,
            userId:req.id
        })
        return res.status(201).json({
            message:"Company registered successfully",
            company,
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to register company",
            success: false
        });
    }
}

export const getCompany = async (req,res) => {
    try {
        const userId = req.id; // logged in user id
        const companies = await Company.find({userId});
        if(!companies){
            return res.status(404).json({
                message:"Companies not found",
                success:false
            })
        }
        return res.status(200).json({
            companies,
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch companies",
            success: false
        });
    }
}

export const getCompaniesById = async (req,res) =>{
    try {
        const companyId = req.params.id;
        const company = await Company.findOne({ _id: companyId, userId: req.id });
        if(!company){
            return res.status(404).json({
                message:"Compnay not found",
                success:false
            })
        }
        return res.status(200).json({
            company,
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch company",
            success: false
        });
    }
}

export const updateCompany = async (req, res) =>{
    try {
        const { name , description, website, location} = req.body || {};
        const file = req.file;

        const updateData = {};
        if (typeof name === "string" && name.trim()) updateData.name = name.trim();
        if (typeof description === "string") updateData.description = description.trim();
        if (typeof website === "string") updateData.website = website.trim();
        if (typeof location === "string") updateData.location = location.trim();
        if (file?.buffer && file?.mimetype) {
            // Temporary local storage strategy until cloud upload is integrated.
            updateData.logo = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
        }
        const company = await Company.findOneAndUpdate(
            { _id: req.params.id, userId: req.id },
            updateData,
            { new:true }
        );

        if(!company){
            return res.status(404).json({
                message:"Company not found",
                success : false
            })
        }
        return res.status(200).json({
            message:"Company information updated",
            company,
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update company",
            success: false
        });
    }
}
