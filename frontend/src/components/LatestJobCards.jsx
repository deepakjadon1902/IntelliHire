import React from 'react'
import { MapPin, Briefcase, DollarSign, Clock, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({job}) => {
    const navigate = useNavigate();
    
    return (
        <div 
            onClick={() => navigate(`/description/${job._id}`)} 
            className='group relative p-5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:border-blue-700 overflow-hidden'
            style={{
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
            }}
        >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/0 to-blue-950/0 group-hover:from-blue-900/20 group-hover:to-blue-950/20 transition-all duration-300 rounded-2xl sm:rounded-3xl"></div>

            <div className='relative'>
                {/* Company Name & Location */}
                <div className='mb-4'>
                    <h1 className='font-bold text-base sm:text-lg text-white group-hover:text-blue-400 transition-colors duration-300'
                        style={{
                            textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
                        }}
                    >
                        {job?.company?.name}
                    </h1>
                    <div className='flex items-center gap-1.5 text-gray-400 mt-1'>
                        <MapPin className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
                        <p className='text-xs sm:text-sm font-medium'>India</p>
                    </div>
                </div>

                {/* Job Title & Description */}
                <div className='mb-4'>
                    <h1 className='font-black text-lg sm:text-xl text-white mb-2 group-hover:text-blue-400 transition-colors duration-300'
                        style={{
                            textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
                        }}
                    >
                        {job?.title}
                    </h1>
                    <p className='text-sm text-gray-400 line-clamp-2'>
                        {job?.description}
                    </p>
                </div>

                {/* Job Badges */}
                <div className='flex flex-wrap items-center gap-2 mb-4'>
                    <span className='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-br from-gray-800 to-black text-blue-400 border border-gray-700'
                        style={{
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                        }}
                    >
                        <Briefcase className='w-3.5 h-3.5' />
                        {job?.position} Positions
                    </span>
                    <span className='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-br from-gray-800 to-black text-red-400 border border-gray-700'
                        style={{
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                        }}
                    >
                        <Clock className='w-3.5 h-3.5' />
                        {job?.jobType}
                    </span>
                    <span className='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-br from-gray-800 to-black text-purple-400 border border-gray-700'
                        style={{
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                        }}
                    >
                        <DollarSign className='w-3.5 h-3.5' />
                        {job?.salary}LPA
                    </span>
                </div>

                {/* View Details CTA - Appears on Hover */}
                <div className='flex items-center justify-end gap-2 text-blue-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    <span>View Details</span>
                    <ArrowRight className='w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300' />
                </div>
            </div>
        </div>
    )
}

export default LatestJobCards