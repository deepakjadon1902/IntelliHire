import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import { ArrowLeft, Loader2, Building2, FileText, Link2, MapPin, Image } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import useGetCompanyById from '@/hooks/useGetCompanyById'
import { setSingleCompany } from '@/redux/companySlice'

const CompanySetup = () => {
    const params = useParams();
    useGetCompanyById(params.id);
    const [input, setInput] = useState({
        name: "",
        description: "",
        website: "",
        location: "",
        file: null
    });
    const {singleCompany} = useSelector(store=>store.company);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", input.name);
        formData.append("description", input.description);
        formData.append("website", input.website);
        formData.append("location", input.location);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            setLoading(true);
            const res = await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                navigate("/admin/companies");
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Failed to update company");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if(!singleCompany){
            return;
        }
        setInput({
            name: singleCompany?.name || "",
            description: singleCompany?.description || "",
            website: singleCompany?.website || "",
            location: singleCompany?.location || "",
            file: null
        })
    },[singleCompany]);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <Navbar />
            <div className='max-w-3xl mx-auto px-4 sm:px-6 py-10'>
                <form onSubmit={submitHandler} className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#0b1324] p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                    <div className='flex items-center justify-between gap-4 mb-8'>
                        <Button type="button" onClick={() => navigate("/admin/companies")} variant="outline" className="flex items-center gap-2 border-white/20 bg-white/5 text-white hover:bg-white/10">
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                        </Button>
                        <h1 className='font-semibold text-2xl'>Brand Profile Setup</h1>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div>
                            <Label className="text-slate-200 flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-blue-300" />
                                Company Name
                            </Label>
                            <div className="relative">
                                <Building2 className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                                <Input
                                    type="text"
                                    name="name"
                                    value={input.name}
                                    onChange={changeEventHandler}
                                    className="border-white/20 bg-white/5 text-white pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <Label className="text-slate-200 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-300" />
                                Description
                            </Label>
                            <div className="relative">
                                <FileText className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                                <Input
                                    type="text"
                                    name="description"
                                    value={input.description}
                                    onChange={changeEventHandler}
                                    className="border-white/20 bg-white/5 text-white pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <Label className="text-slate-200 flex items-center gap-2">
                                <Link2 className="w-4 h-4 text-blue-300" />
                                Website
                            </Label>
                            <div className="relative">
                                <Link2 className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                                <Input
                                    type="text"
                                    name="website"
                                    value={input.website}
                                    onChange={changeEventHandler}
                                    className="border-white/20 bg-white/5 text-white pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <Label className="text-slate-200 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-blue-300" />
                                Location
                            </Label>
                            <div className="relative">
                                <MapPin className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                                <Input
                                    type="text"
                                    name="location"
                                    value={input.location}
                                    onChange={changeEventHandler}
                                    className="border-white/20 bg-white/5 text-white pl-10"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <Label className="text-slate-200 flex items-center gap-2">
                                <Image className="w-4 h-4 text-blue-300" />
                                Logo
                            </Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={changeFileHandler}
                                className="border-white/20 bg-white/5 text-white file:text-slate-200"
                            />
                        </div>
                    </div>
                    {
                        loading ? <Button className="w-full mt-6 bg-[#1d4ed8] hover:bg-[#1e40af] text-white"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full mt-6 bg-[#1d4ed8] hover:bg-[#1e40af] text-white">Save Profile</Button>
                    }
                </form>
            </div>

        </div>
    )
}

export default CompanySetup
