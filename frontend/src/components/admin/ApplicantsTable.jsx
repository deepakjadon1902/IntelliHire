import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { CheckCircle2, MoreHorizontal, XCircle, User, Mail, Phone, BarChart3, FileText, Info, Calendar, Trophy } from 'lucide-react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import { APPLICATION_API_END_POINT, USER_API_END_POINT } from '@/utils/constant';
import axios from 'axios';

const shortlistingStatus = ["Accepted", "Rejected"];

const statusClasses = {
    Pending: "bg-amber-500/15 text-amber-300 border-amber-400/20",
    Accepted: "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
    Rejected: "bg-rose-500/15 text-rose-300 border-rose-400/20",
};

const ApplicantsTable = ({ onUpdated }) => {
    const { applicants } = useSelector(store => store.application);
    const applicationList = applicants?.applications || [];

    const statusHandler = async (status, id) => {
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.post(`${APPLICATION_API_END_POINT}/status/${id}/update`, { status });
            if (res.data.success) {
                toast.success(res.data.message);
                if (onUpdated) {
                    onUpdated(true);
                }
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update status");
        }
    }

    return (
        <div className="rounded-2xl border border-white/10 bg-[#050816]/60 p-2 sm:p-3">
            <Table>
            <TableCaption>Highest fit signals appear first</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Trophy className="w-4 h-4 text-amber-300" />
                                Rank
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <User className="w-4 h-4 text-blue-300" />
                                Candidate
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Mail className="w-4 h-4 text-blue-300" />
                                Email
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Phone className="w-4 h-4 text-blue-300" />
                                Contact
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-blue-300" />
                                ATS Score
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Info className="w-4 h-4 text-blue-300" />
                                ATS Notes
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-300" />
                                Resume Insights
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-blue-300" />
                                Status
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-300" />
                                Resume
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
                        applicationList.map((item) => (
                            <TableRow key={item._id} className="hover:bg-transparent">
                                <TableCell className="font-medium">{item?.atsRank || '-'}</TableCell>
                                <TableCell className="font-medium">{item?.fullName || item?.applicant?.fullname}</TableCell>
                                <TableCell>{item?.email || item?.applicant?.email}</TableCell>
                                <TableCell>{item?.phoneNumber || item?.applicant?.phoneNumber}</TableCell>
                                <TableCell>
                                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${
                                        typeof item?.atsScore === "number" && item.atsScore >= 70
                                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/20"
                                            : "bg-slate-500/15 text-slate-300 border-slate-400/20"
                                    }`}>
                                        {item?.atsScore ?? 'NA'}
                                    </span>
                                </TableCell>
                                <TableCell className="max-w-xs" title={item?.atsExplanation || ''}>
                                    <p className="line-clamp-2 text-slate-300">
                                        {item?.atsExplanation ? item.atsExplanation : 'Not available yet. Evidence scoring is still running.'}
                                    </p>
                                    {item?.atsBreakdown?.matchedSkills?.length ? (
                                        <p className="text-[11px] text-emerald-300 mt-1">
                                            Matched: {item.atsBreakdown.matchedSkills.slice(0, 4).join(", ")}
                                        </p>
                                    ) : null}
                                    {item?.atsBreakdown?.missingSkills?.length ? (
                                        <p className="text-[11px] text-rose-300 mt-1">
                                            Missing: {item.atsBreakdown.missingSkills.slice(0, 3).join(", ")}
                                        </p>
                                    ) : null}
                                </TableCell>
                                <TableCell className="max-w-sm">
                                    <p className="text-xs text-slate-300 line-clamp-2">
                                        Skills: {(item?.resumeSkills?.length ? item.resumeSkills : item?.applicant?.profile?.skills || []).slice(0, 6).join(", ") || "NA"}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Exp: {item?.resumeExperience || item?.applicant?.profile?.experience || "NA"} | Strengths: {item?.resumeStrengths || item?.applicant?.profile?.strengths || "NA"} | Improvement: {item?.resumeWeakness || item?.applicant?.profile?.weakness || "NA"}
                                    </p>
                                </TableCell>
                                <TableCell>
                                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${statusClasses[item?.status || "Pending"]}`}>
                                        {item?.status || "Pending"}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    {
                                        item?.resumeFileId ? (
                                            <a className="text-blue-600 cursor-pointer" href={`${APPLICATION_API_END_POINT}/resume/${item?.resumeFileId}`} target="_blank" rel="noopener noreferrer">{item?.resumeOriginalName || 'Resume'}</a>
                                        ) : item?.applicant?.profile?.resumeFileId ? (
                                            <a className="text-blue-600 cursor-pointer" href={`${USER_API_END_POINT}/resume/${item?.applicant?.profile?.resumeFileId}`} target="_blank" rel="noopener noreferrer">{item?.applicant?.profile?.resumeOriginalName || 'Resume'}</a>
                                        ) : item?.applicant?.profile?.resume ? (
                                            <a className="text-blue-600 cursor-pointer" href={item?.applicant?.profile?.resume} target="_blank" rel="noopener noreferrer">{item?.applicant?.profile?.resumeOriginalName || 'Resume'}</a>
                                        ) : (
                                            <span>NA</span>
                                        )
                                    }
                                </TableCell>
                                <TableCell>{item?.createdAt?.split("T")[0]}</TableCell>
                                <TableCell className="text-right cursor-pointer">
                                    <Popover>
                                        <PopoverTrigger>
                                            <MoreHorizontal />
                                        </PopoverTrigger>
                                        <PopoverContent className="w-32">
                                            {
                                                shortlistingStatus.map((status, index) => {
                                                    return (
                                                        <div onClick={() => statusHandler(status, item?._id)} key={index} className='flex w-full items-center gap-2 my-2 cursor-pointer'>
                                                            {status === "Accepted" ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                                                            <span>{status}</span>
                                                        </div>
                                                    )
                                                })
                                            }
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

export default ApplicantsTable
