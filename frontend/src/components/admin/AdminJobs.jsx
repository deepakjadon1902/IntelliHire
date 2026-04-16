import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button' 
import { useNavigate } from 'react-router-dom' 
import { useDispatch } from 'react-redux' 
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'
import { Plus, Search } from 'lucide-react'

const AdminJobs = () => {
  useGetAllAdminJobs();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input, dispatch]);
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/assets/brand/ai-abstract.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-black/60" />
      <Navbar />
      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 py-8'>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#0b1324] p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">Recruiter Job Command</h1>
            <p className="text-sm text-slate-300 mt-1">Post roles with clarity, track interest, and shortlist the right talent faster.</p>
          </div>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 my-5'>
          <div className="relative sm:w-[340px]">
            <Search className="w-4 h-4 text-blue-300 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              className="w-full border-white/20 bg-white/5 text-white placeholder:text-slate-400 pl-10"
              placeholder="Search by role or company"
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <Button onClick={() => navigate("/admin/jobs/create")} className="bg-[#1d4ed8] hover:bg-[#1e40af] text-white">
            <Plus className="w-4 h-4 mr-2" />
            Post New Role
          </Button>
        </div>
        <AdminJobsTable />
        </div>
      </div>
    </div>
  )
}

export default AdminJobs
