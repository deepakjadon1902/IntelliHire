import React, { useEffect, useMemo, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useNavigate, useParams } from 'react-router-dom'
import { BriefcaseBusiness, Loader2, FileText, ListChecks, DollarSign, MapPin, Clock, Users, Building2 } from 'lucide-react'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'

const parseLooseNumber = (value) => {
    if (typeof value === 'number' && Number.isFinite(value)) return value
    if (typeof value === 'string') {
        const cleaned = value.replace(/,/g, '').trim().toLowerCase()
        if (cleaned === 'fresher') return 0
        const match = cleaned.match(/-?\d+(\.\d+)?/)
        if (match) return Number(match[0])
    }
    return NaN
}

const PostJob = () => {
    useGetAllCompanies();
    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: 0,
        companyId: ""
    });
    const [loading, setLoading]= useState(false);
    const [prefillLoading, setPrefillLoading] = useState(false);
    const navigate = useNavigate();
    const { id: jobId } = useParams();
    const isEditMode = Boolean(jobId);

    const { companies } = useSelector(store => store.company);
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const selectChangeHandler = (value) => {
        setInput({...input, companyId:value});
    };

    useEffect(() => {
        if (!isEditMode) return;
        const fetchJobDetails = async () => {
            try {
                setPrefillLoading(true);
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                    withCredentials: true
                });
                if (res.data.success) {
                    const job = res.data.job;
                    setInput({
                        title: job.title || "",
                        description: job.description || "",
                        requirements: Array.isArray(job.requirements) ? job.requirements.join(", ") : "",
                        salary: job.salary?.toString() || "",
                        location: job.location || "",
                        jobType: job.jobType || "",
                        experience: (job.experienceLevel ?? job.experience ?? "").toString(),
                        position: job.position ?? 0,
                        companyId: job.company?._id || job.company || ""
                    });
                }
            } catch (error) {
                console.log(error);
                toast.error(error?.response?.data?.message || "Failed to load job details");
            } finally {
                setPrefillLoading(false);
            }
        };
        fetchJobDetails();
    }, [isEditMode, jobId]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const salaryNum = parseLooseNumber(input.salary);
            const experienceNum = parseLooseNumber(input.experience);
            const positionNum = parseLooseNumber(input.position);
            if (!input.companyId) {
                toast.error("Please select a company");
                return;
            }
            if (!Number.isFinite(salaryNum) || !Number.isFinite(experienceNum) || !Number.isFinite(positionNum) || positionNum <= 0) {
                toast.error("Use valid values. Example: 6 LPA, 2+ years, position 3");
                return;
            }
            setLoading(true);
            const payload = {
                ...input,
                salary: salaryNum,
                experience: experienceNum,
                position: positionNum,
            };
            const endpoint = isEditMode ? `${JOB_API_END_POINT}/update/${jobId}` : `${JOB_API_END_POINT}/post`;
            const request = isEditMode ? axios.put : axios.post;
            const res = await request(endpoint, payload,{
                headers:{
                    'Content-Type':'application/json'
                },
                withCredentials:true
            });
            if(res.data.success){
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to save job");
        } finally{
            setLoading(false);
        }
    }
    const selectedCompanyValue = useMemo(() => {
        const company = companies.find((companyItem) => companyItem._id === input.companyId);
        return company ? company._id : "";
    }, [companies, input.companyId]);

    return (
        <div className="workspace-page">
            <Navbar />
            <div className='max-w-5xl mx-auto px-4 sm:px-6 py-10'>
                <form onSubmit = {submitHandler} className='workspace-panel p-6 sm:p-8'>
                    <div className="mb-7">
                        <h1 className="text-2xl font-semibold flex items-center gap-2">
                            <BriefcaseBusiness className="w-6 h-6 workspace-icon" />
                            {isEditMode ? "Refine the Role" : "Create a Role Candidates Trust"}
                        </h1>
                        <p className="text-sm workspace-copy mt-1">
                            {isEditMode ? "Improve clarity so the right talent opts in." : "Clear role details help serious candidates self‑select and apply."}
                        </p>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <BriefcaseBusiness className="w-4 h-4 workspace-icon" />
                                Title
                            </Label>
                            <Input
                                type="text"
                                name="title"
                                value={input.title}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <FileText className="w-4 h-4 workspace-icon" />
                                Description
                            </Label>
                            <Input
                                type="text"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <ListChecks className="w-4 h-4 workspace-icon" />
                                Requirements
                            </Label>
                            <Input
                                type="text"
                                name="requirements"
                                value={input.requirements}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <DollarSign className="w-4 h-4 workspace-icon" />
                                Salary
                            </Label>
                            <Input
                                type="text"
                                name="salary"
                                value={input.salary}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <MapPin className="w-4 h-4 workspace-icon" />
                                Location
                            </Label>
                            <Input
                                type="text"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <Clock className="w-4 h-4 workspace-icon" />
                                Job Type
                            </Label>
                            <Input
                                type="text"
                                name="jobType"
                                value={input.jobType}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <Users className="w-4 h-4 workspace-icon" />
                                Experience Level
                            </Label>
                            <Input
                                type="text"
                                name="experience"
                                value={input.experience}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        <div>
                            <Label className="workspace-copy flex items-center gap-2">
                                <Users className="w-4 h-4 workspace-icon" />
                                No of Position
                            </Label>
                            <Input
                                type="number"
                                name="position"
                                value={input.position}
                                onChange={changeEventHandler}
                                className="my-1 workspace-input"
                            />
                        </div>
                        {
                            companies.length > 0 && (
                                <div className="sm:col-span-2 space-y-2">
                                    <Label className="workspace-copy flex items-center gap-2">
                                        <Building2 className="w-4 h-4 workspace-icon" />
                                        Company
                                    </Label>
                                    <Select value={selectedCompanyValue || undefined} onValueChange={selectChangeHandler} disabled={prefillLoading}>
                                        <SelectTrigger className="workspace-input">
                                            <SelectValue placeholder="Select a Company" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {
                                                    companies.map((company) => {
                                                        return (
                                                            <SelectItem key={company?._id} value={company?._id}>{company.name}</SelectItem>
                                                        )
                                                    })
                                                }

                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )
                        }
                    </div> 
                    {
                        loading ? <Button className="w-full mt-6 workspace-primary" disabled> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full mt-6 workspace-primary" disabled={prefillLoading}>{isEditMode ? "Update Job" : "Post New Job"}</Button>
                    }
                    {
                        companies.length === 0 && <p className='text-xs text-rose-300 font-semibold text-center my-3'>Please register a company first before posting jobs.</p>
                    }
                    {
                        isEditMode && prefillLoading && <p className='text-xs workspace-copy font-medium text-center my-3'>Loading job details...</p>
                    }
                </form>
            </div>
        </div>
    )
}

export default PostJob
