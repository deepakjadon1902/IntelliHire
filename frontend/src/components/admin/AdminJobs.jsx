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
    <div className="workspace-page relative overflow-hidden">
      <Navbar />
      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 py-8'>
        <div className="workspace-panel p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">Recruiter Job Command</h1>
            <p className="text-sm workspace-copy mt-1">Post roles with clarity, track interest, and shortlist the right talent faster.</p>
          </div>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 my-5'>
          <div className="relative sm:w-[340px]">
            <Search className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              className="w-full workspace-input pl-10"
              placeholder="Search by role or company"
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <Button onClick={() => navigate("/admin/jobs/create")} className="workspace-primary">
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
