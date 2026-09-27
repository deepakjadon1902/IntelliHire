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
        <div className="workspace-page">
            <Navbar />
            <div className='max-w-3xl mx-auto px-4 sm:px-6 py-10'>
                <div className="workspace-panel p-6 sm:p-8">
                <Button variant="outline" onClick={() => navigate("/admin/companies")} className="mb-6 workspace-secondary">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Companies
                </Button>
                <div className='mb-8'>
                    <h1 className='font-semibold text-2xl flex items-center gap-2'>
                        <Building2 className="w-6 h-6 workspace-icon" />
                        Create Your Hiring Brand
                    </h1>
                    <p className='workspace-copy mt-2'>Start with a clean company profile so candidates see your mission, culture, and credibility.</p>
                </div>

                <Label className="workspace-copy flex items-center gap-2">
                    <Building2 className="w-4 h-4 workspace-icon" />
                    Company Name
                </Label>
                <div className="relative my-2">
                    <Building2 className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                        type="text"
                        className="workspace-input pl-10"
                        placeholder="IntelliHire, Microsoft, Acme Labs..."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                    />
                </div>
                <div className='flex items-center justify-end gap-2 mt-8'>
                    <Button variant="outline" onClick={() => navigate("/admin/companies")} className="workspace-secondary">Cancel</Button>
                    <Button onClick={registerNewCompany} disabled={loading} className="workspace-primary">
                        {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</> : "Continue"}
                    </Button>
                </div>
                </div>
            </div>
        </div>
    )
}

export default CompanyCreate
