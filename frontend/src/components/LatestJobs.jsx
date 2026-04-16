import React from 'react'
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { Briefcase, TrendingUp } from 'lucide-react';

const LatestJobs = () => {
    const {allJobs} = useSelector(store=>store.job);
   
    return (
        <div className='relative bg-black py-12 sm:py-16 lg:py-20 overflow-hidden'>
            {/* 3D Background Effects */}
            <div className='absolute inset-0 opacity-10'>
                <div className='absolute inset-0' style={{
                    backgroundImage: `linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}></div>
            </div>

            <div className='absolute top-20 left-10 w-96 h-96 bg-blue-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse' style={{ animationDuration: '6s' }}></div>
            <div className='absolute bottom-20 right-10 w-96 h-96 bg-blue-950 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse' style={{ animationDuration: '8s', animationDelay: '2s' }}></div>

            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 sm:mb-12">
                    <div>
                        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-2'
                            style={{
                                textShadow: '0 5px 15px rgba(0, 0, 0, 0.8), 0 10px 30px rgba(30, 58, 138, 0.5)'
                            }}
                        >
                            <span className='bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent'
                                style={{
                                    textShadow: 'none',
                                    filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                                }}
                            >
                                Latest & Top
                            </span>
                            <br className="sm:hidden" />
                            <span className="sm:ml-3">Job Openings</span>
                        </h1>
                        <p className="text-gray-400 text-sm sm:text-base mt-2"
                            style={{
                                textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
                            }}
                        >
                            Discover the newest opportunities from top companies
                        </p>
                    </div>

                    {/* View All Button - Desktop */}
                    {allJobs.length > 0 && (
                        <button className="hidden sm:flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-br from-blue-900 to-blue-950 text-white font-bold border-2 border-blue-700 transform transition-all duration-300 hover:scale-105"
                            style={{
                                boxShadow: '0 8px 20px rgba(30, 58, 138, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'
                            }}
                        >
                            <TrendingUp className="w-5 h-5" />
                            View All Jobs
                        </button>
                    )}
                </div>

                {/* Jobs Grid */}
                {allJobs.length <= 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 sm:py-20">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800 flex items-center justify-center mb-6"
                            style={{
                                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                            }}
                        >
                            <Briefcase className="w-10 h-10 sm:w-12 sm:h-12 text-gray-600" />
                        </div>
                        <h3 className="text-white text-xl sm:text-2xl font-bold mb-2"
                            style={{
                                textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
                            }}
                        >
                            No Job Available
                        </h3>
                        <p className="text-gray-400 text-sm sm:text-base">
                            Check back soon for new opportunities
                        </p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
                        {allJobs?.slice(0, 6).map((job) => (
                            <LatestJobCards key={job._id} job={job} />
                        ))}
                    </div>
                )}

                {/* View All Button - Mobile */}
                {allJobs.length > 0 && (
                    <div className="flex sm:hidden justify-center mt-8">
                        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-br from-blue-900 to-blue-950 text-white font-bold border-2 border-blue-700 transform transition-all duration-300 active:scale-95"
                            style={{
                                boxShadow: '0 8px 20px rgba(30, 58, 138, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'
                            }}
                        >
                            <TrendingUp className="w-5 h-5" />
                            View All Jobs
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default LatestJobs