import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'
import { ArrowLeft, Building2, Loader2 } from 'lucide-react'

const CompanyCreate = () => {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const registerNewCompany = async () => {
        if(!companyName?.trim()){
            toast.error("Company name is required");
            return;
        }
        try {
            setLoading(true);
            const res = await axios.post(`${COMPANY_API_END_POINT}/registerCompany`, {companyName: companyName.trim()}, {
                headers:{
                    'Content-Type':'application/json'
                },
                withCredentials:true
            });
            if(res?.data?.success){
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                const companyId = res?.data?.company?._id;
                navigate(`/admin/companies/${companyId}`);
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Failed to create company");
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <Navbar />
            <div className='max-w-3xl mx-auto px-4 sm:px-6 py-10'>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#0b1324] p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <Button variant="outline" onClick={() => navigate("/admin/companies")} className="mb-6 border-white/20 bg-white/5 text-white hover:bg-white/10">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Companies
                </Button>
                <div className='mb-8'>
                    <h1 className='font-semibold text-2xl flex items-center gap-2'>
                        <Building2 className="w-6 h-6 text-blue-400" />
                        Create Your Hiring Brand
                    </h1>
                    <p className='text-slate-300 mt-2'>Start with a clean company profile so candidates see your mission, culture, and credibility.</p>
                </div>

                <Label className="text-slate-200 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-300" />
                    Company Name
                </Label>
                <div className="relative my-2">
                    <Building2 className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                        type="text"
                        className="border-white/20 bg-white/5 text-white placeholder:text-slate-400 pl-10"
                        placeholder="IntelliHire, Microsoft, Acme Labs..."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                    />
                </div>
                <div className='flex items-center justify-end gap-2 mt-8'>
                    <Button variant="outline" onClick={() => navigate("/admin/companies")} className="border-white/20 bg-white/5 text-white hover:bg-white/10">Cancel</Button>
                    <Button onClick={registerNewCompany} disabled={loading} className="bg-[#1d4ed8] hover:bg-[#1e40af] text-white">
                        {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</> : "Continue"}
                    </Button>
                </div>
                </div>
            </div>
        </div>
    )
}

export default CompanyCreate
