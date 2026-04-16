import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Edit2, Eye, MoreHorizontal, Building2, Briefcase, Users, Calendar } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const AdminJobsTable = () => { 
    const {allAdminJobs, searchJobByText} = useSelector(store=>store.job);

    const [filterJobs, setFilterJobs] = useState(allAdminJobs);
    const navigate = useNavigate();

    useEffect(()=>{ 
        const filteredJobs = allAdminJobs.filter((job)=>{
            if(!searchJobByText){
                return true;
            };
            return job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) || job?.company?.name.toLowerCase().includes(searchJobByText.toLowerCase());

        });
        setFilterJobs(filteredJobs);
    },[allAdminJobs,searchJobByText])
    return (
        <div className="rounded-2xl border border-white/10 bg-[#050816]/60 p-2 sm:p-3">
            <Table>
            <TableCaption>Roles published from your recruiter workspace</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-blue-300" />
                                Company Name
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-blue-300" />
                                Role
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Users className="w-4 h-4 text-blue-300" />
                                Applicants
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-blue-300" />
                                Date
                            </span>
                        </TableHead>
                        <TableHead className="text-right">
                            <span className="inline-flex items-center gap-2 justify-end">
                                <MoreHorizontal className="w-4 h-4 text-blue-300" />
                                Action
                            </span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        filterJobs?.map((job) => (
                            <TableRow key={job?._id || job?.id || `${job?.company?.name}-${job?.title}`} className="hover:bg-transparent">
                                <TableCell>{job?.company?.name}</TableCell>
                                <TableCell className="font-medium">{job?.title}</TableCell>
                                <TableCell>{job?.applications?.length || job?.application?.length || 0}</TableCell>
                                <TableCell>{job?.createdAt?.split("T")[0]}</TableCell>
                                <TableCell className="text-right cursor-pointer">
                                    <Popover>
                                        <PopoverTrigger><MoreHorizontal /></PopoverTrigger>
                                        <PopoverContent className="w-32">
                                            <div onClick={()=> navigate(`/admin/jobs/${job?._id}/edit`)} className='flex items-center gap-2 w-fit cursor-pointer'>
                                                <Edit2 className='w-4' />
                                                <span>Edit</span>
                                            </div>
                                            <div onClick={()=> navigate(`/admin/jobs/${job._id}/applicants`)} className='flex items-center w-fit gap-2 cursor-pointer mt-2'>
                                                <Eye className='w-4'/>
                                                <span>Applicants</span>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </TableRow>

                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AdminJobsTable
