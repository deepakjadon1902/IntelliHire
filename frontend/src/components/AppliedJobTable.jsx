import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    const {allAppliedJobs} = useSelector(store=>store.job);
    
    return (
        <div className="relative overflow-hidden">
            {/* Premium glassmorphism table container - 60/30/10 ratio */}
            <div className="
                relative
                rounded-[26px]
                p-[1px]
                bg-gradient-to-br from-[#020617]/70 via-[#1d4ed8]/35 to-white/15
                shadow-[0_25px_80px_rgba(15,23,42,0.98),0_0_30px_rgba(16,185,129,0.15)]
                before:content-['']
                before:absolute before:inset-[1px]
                before:rounded-[24px]
                before:bg-[radial-gradient(circle_at_0%_0%,rgba(2,6,23,0.7),transparent_55%),radial-gradient(circle_at_100%_0%,rgba(29,78,216,0.35),transparent_55%),linear-gradient(135deg,rgba(16,185,129,0.15),rgba(239,68,68,0.15),rgba(2,6,23,0.98))]
                before:z-[-1]
            ">
                <div className="
                    relative
                    rounded-[24px]
                    border border-white/20
                    bg-gradient-to-br from-white/12 via-[#020617]/85 to-white/8
                    backdrop-blur-3xl
                    shadow-[0_20px_60px_rgba(15,23,42,0.95)]
                    overflow-hidden
                ">
                    {/* Subtle metallic inner glow */}
                    <div className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/5 shadow-[inset_0_0_0_1px_rgba(29,78,216,0.4),inset_0_0_20px_rgba(16,185,129,0.1)]" />
                    
                    {/* Table */}
                    <Table className="w-full">
                        <TableCaption className="text-sm text-white/90 py-6 border-b border-white/10">
                            A list of your applied jobs
                            <span className="inline-flex items-center gap-2 ml-3 px-3 py-1.5 bg-gradient-to-r from-emerald-400/20 to-red-500/20 rounded-full border border-white/30 text-xs font-medium shadow-sm">
                                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-red-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse" />
                                {allAppliedJobs.length} applications
                            </span>
                        </TableCaption>
                        
                        <TableHeader className="border-b border-white/15">
                            <TableRow className="hover:bg-white/5 transition-colors duration-200 border-b border-white/10">
                                <TableHead className="text-left text-white font-semibold text-sm tracking-wide py-4">Date</TableHead>
                                <TableHead className="text-left text-white font-semibold text-sm tracking-wide py-4">Job Role</TableHead>
                                <TableHead className="text-left text-white font-semibold text-sm tracking-wide py-4">Company</TableHead>
                                <TableHead className="text-right text-white font-semibold text-sm tracking-wide py-4">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        
                        <TableBody>
                            {allAppliedJobs.length <= 0 ? (
                                <TableRow>
                                    <TableCell 
                                        colSpan={4} 
                                        className="text-center py-16 text-white/80 bg-gradient-to-r from-[#020617]/50 via-white/5 to-[#1d4ed8]/10 rounded-xl border border-white/10 shadow-[inset_0_4px_20px_rgba(2,6,23,0.3)]"
                                    >
                                        <div className="space-y-3">
                                            <span className="inline-flex h-14 w-14 mx-auto rounded-full bg-gradient-to-r from-emerald-400/25 via-red-500/25 to-emerald-400/25 border-2 border-white/40 shadow-[0_0_25px_rgba(16,185,129,0.4)] animate-pulse">
                                                <span className="h-7 w-7 rounded-full bg-gradient-to-r from-emerald-400 to-red-500 shadow-[0_0_20px_rgba(16,185,129,1)] mx-auto mt-3.5 animate-ping" />
                                            </span>
                                            <p className="text-xl font-semibold text-white">You haven't applied any job yet</p>
                                            <p className="text-sm text-white/85 max-w-md mx-auto leading-relaxed">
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
                                        className="hover:bg-gradient-to-r hover:from-white/10 hover:via-[#020617]/50 hover:to-white/5 hover:shadow-[0_8px_32px_rgba(29,78,216,0.2)] transition-all duration-300 border-b border-white/8 last:border-b-0"
                                    >
                                        <TableCell className="text-white/90 font-medium text-sm py-4">
                                            {appliedJob?.createdAt?.split("T")[0]}
                                        </TableCell>
                                        <TableCell className="text-white font-semibold text-sm py-4 max-w-md truncate">
                                            {appliedJob.job?.title}
                                        </TableCell>
                                        <TableCell className="text-white/95 font-medium text-sm py-4">
                                            {appliedJob.job?.company?.name}
                                        </TableCell>
                                        <TableCell className="text-right py-4">
                                            <Badge 
                                                className={`
                                                    font-semibold text-xs px-4 py-2 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.3)]
                                                    border border-white/25 backdrop-blur-sm
                                                    transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_20px_rgba(0,0,0,0.4)]
                                                    ${
                                                        statusValue === "rejected" 
                                                            ? 'bg-gradient-to-r from-red-500/95 via-red-600/85 to-red-500/95 text-white shadow-[0_0_25px_rgba(239,68,68,0.7)] hover:shadow-[0_0_35px_rgba(239,68,68,0.9)]' 
                                                            : statusValue === 'pending' 
                                                            ? 'bg-gradient-to-r from-[#020617]/95 via-gray-500/70 to-[#1d4ed8]/50 text-white shadow-[0_0_20px_rgba(156,163,175,0.6)] hover:shadow-[0_0_30px_rgba(156,163,175,0.8)]' 
                                                            : 'bg-gradient-to-r from-emerald-500/95 via-emerald-600/85 to-emerald-500/95 text-white shadow-[0_0_25px_rgba(16,185,129,0.8)] hover:shadow-[0_0_35px_rgba(16,185,129,1)]'
                                                    }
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
            </div>

            {/* Premium metallic water glossy effects */}
            <style>{`
                @keyframes shine {
                    0% { transform: translateX(-100%); }
                    50% { transform: translateX(120%); }
                    100% { transform: translateX(120%); }
                }
                @keyframes water {
                    0%, 100% { transform: translateX(-100%) scaleX(1); }
                    50% { transform: translateX(100%) scaleX(1.1); }
                }
            `}</style>
        </div>
    )
}

export default AppliedJobTable
