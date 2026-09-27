import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'
import { Building2, Plus, Search } from 'lucide-react'

const Companies = () => {
    useGetAllCompanies();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(setSearchCompanyByText(input));
    },[input, dispatch]);
    return (
        <div className="workspace-page relative overflow-hidden">
            <Navbar />
            <div className='relative max-w-7xl mx-auto px-4 sm:px-6 py-8'>
                <div className="workspace-panel p-6 sm:p-8">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold flex items-center gap-2">
                        <Building2 className="w-6 h-6 workspace-icon" />
                        Hiring Brand Hub
                    </h1>
                    <p className="text-sm workspace-copy mt-1">Show candidates who you are, what you stand for, and why your roles are worth their time.</p>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 my-5'>
                    <div className="relative sm:w-[340px]">
                        <Search className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                            className="w-full workspace-input pl-10"
                            placeholder="Search company by name"
                            onChange={(e) => setInput(e.target.value)}
                        />
                    </div>
                    <Button onClick={() => navigate("/admin/companies/create")} className="workspace-primary">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Company
                    </Button>
                </div>
                <CompaniesTable/>
                </div>
            </div>
        </div>
    )
}

export default Companies
