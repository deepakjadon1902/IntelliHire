import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const statusClasses = {
    rejected: "border-rose-200 bg-rose-50 text-rose-700",
    pending: "border-[rgba(91,76,202,0.18)] bg-[rgba(91,76,202,0.08)] text-black",
    accepted: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

const AppliedJobTable = () => {
    const {allAppliedJobs} = useSelector(store=>store.job);
    
    return (
        <div className="workspace-panel overflow-hidden p-2 sm:p-3">
                    <Table className="w-full">
                        <TableCaption className="workspace-muted py-5">
                            A list of your applied jobs
                            <span className="inline-flex items-center gap-2 ml-3 rounded-full border border-[rgba(91,76,202,0.18)] bg-[rgba(91,76,202,0.08)] px-3 py-1.5 text-xs font-medium text-black">
                                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                                {allAppliedJobs.length} applications
                            </span>
                        </TableCaption>
                        
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="text-left text-black font-semibold text-sm py-4">Date</TableHead>
                                <TableHead className="text-left text-black font-semibold text-sm py-4">Job Role</TableHead>
                                <TableHead className="text-left text-black font-semibold text-sm py-4">Company</TableHead>
                                <TableHead className="text-right text-black font-semibold text-sm py-4">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        
                        <TableBody>
                            {allAppliedJobs.length <= 0 ? (
                                <TableRow>
                                    <TableCell 
                                        colSpan={4} 
                                        className="text-center py-16"
                                    >
                                        <div className="space-y-3">
                                            <span className="inline-flex h-14 w-14 mx-auto items-center justify-center rounded-full bg-[rgba(91,76,202,0.1)]">
                                                <span className="h-6 w-6 rounded-full bg-[var(--color-primary)]" />
                                            </span>
                                            <p className="text-xl font-semibold text-black">You haven't applied any job yet</p>
                                            <p className="workspace-muted max-w-md mx-auto leading-relaxed">
                                                Start exploring opportunities and apply to jobs that match your skills and experience.
                                            </p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                allAppliedJobs.map((appliedJob) => {
                                    const statusValue = (appliedJob?.status || '').toLowerCase();
                                    return (
                                    <TableRow 
                                        key={appliedJob._id}
                                        className="text-black hover:bg-[rgba(91,76,202,0.06)] transition-colors duration-200"
                                    >
                                        <TableCell className="font-medium text-sm py-4">
                                            {appliedJob?.createdAt?.split("T")[0]}
                                        </TableCell>
                                        <TableCell className="font-semibold text-sm py-4 max-w-md truncate">
                                            {appliedJob.job?.title}
                                        </TableCell>
                                        <TableCell className="font-medium text-sm py-4">
                                            {appliedJob.job?.company?.name}
                                        </TableCell>
                                        <TableCell className="text-right py-4">
                                            <Badge 
                                                className={`
                                                    rounded-full border px-4 py-2 text-xs font-semibold
                                                    ${statusClasses[statusValue] || statusClasses.accepted}
                                                `}
                                            >
                                                {(appliedJob.status || 'Pending').toUpperCase()}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
        </div>
    )
}

export default AppliedJobTable
