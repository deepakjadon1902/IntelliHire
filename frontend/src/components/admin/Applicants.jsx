import React, { useCallback, useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { Button } from '../ui/button';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const Applicants = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const {applicants} = useSelector(store=>store.application);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const fetchAllApplicants = useCallback(async (silent = false) => {
        try {
            if (!silent) setLoading(true);
            const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants`, { withCredentials: true });
            dispatch(setAllApplicants(res.data.job));
        } catch (error) {
            console.log(error);
            if (!silent) {
                toast.error(error?.response?.data?.message || "Failed to load applicants");
            }
        } finally {
            if (!silent) setLoading(false);
        }
    }, [dispatch, params.id]);

    useEffect(() => {
        if (params.id) {
            fetchAllApplicants();
            const intervalId = setInterval(() => {
                fetchAllApplicants(true);
            }, 8000);
            return () => clearInterval(intervalId);
        }
    }, [params.id, fetchAllApplicants]);

    return (
        <div className="workspace-page relative overflow-hidden">
            <Navbar />
            <div className='relative max-w-7xl mx-auto px-4 sm:px-6 py-8'>
                <div className="workspace-panel p-6 sm:p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                        <div>
                            <h1 className='font-semibold text-2xl'>Shortlist with Confidence</h1>
                            <p className="text-sm workspace-copy mt-1">
                                {applicants?.applications?.length || 0} applicants ranked by evidence, skills, and ATS fit
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" onClick={() => navigate('/admin/jobs')} className="workspace-secondary">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Jobs
                            </Button>
                            <Button type="button" onClick={() => fetchAllApplicants()} className="workspace-primary">
                                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                                Refresh
                            </Button>
                        </div>
                    </div>

                    <ApplicantsTable onUpdated={fetchAllApplicants} />
                </div>
            </div>
        </div>
    )
}

export default Applicants
