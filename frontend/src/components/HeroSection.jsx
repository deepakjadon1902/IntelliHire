import React, { useState } from 'react'
import { Search, Briefcase, TrendingUp, Users } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useNavigate } from 'react-router-dom'
import { Input } from './ui/input'
import { Button } from './ui/button'

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query.trim().split(/\s+/).filter(Boolean).join('|')));
        navigate("/jobs");
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            searchJobHandler();
        }
    }

    return (
        <div className='relative min-h-screen overflow-hidden bg-black'>
            <div
                className='pointer-events-none absolute inset-0 opacity-55'
                style={{
                    backgroundImage: "url('/assets/brand/office-meeting.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />
            <div className='pointer-events-none absolute inset-0 bg-black/40' />
            {/* Animated 3D Background Grid */}
            <div className='absolute inset-0 opacity-20'>
                <div className='absolute inset-0' style={{
                    backgroundImage: `linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                    transform: 'perspective(500px) rotateX(60deg)',
                    transformOrigin: 'center top'
                }}></div>
            </div>

            {/* 3D Floating Orbs */}
            <div className='absolute top-20 left-10 w-64 h-64 bg-blue-900 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse' style={{ animationDuration: '4s' }}></div>
            <div className='absolute top-40 right-20 w-80 h-80 bg-blue-800 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse' style={{ animationDuration: '6s', animationDelay: '1s' }}></div>
            <div className='absolute bottom-20 left-1/3 w-72 h-72 bg-blue-950 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-pulse' style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
            
            <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='text-center py-12 sm:py-16 lg:py-24 min-h-screen flex flex-col justify-center'>
                    {/* 3D Badge */}
                    <div className='flex justify-center mb-6 sm:mb-8'>
                        <span className='inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-br from-blue-900 to-blue-950 text-white font-bold text-xs sm:text-sm border-2 border-blue-700 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl' style={{
                            boxShadow: '0 10px 40px rgba(30, 58, 138, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                            textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
                        }}>
                            <TrendingUp className='w-3 h-3 sm:w-4 sm:h-4' />
                            <span className='hidden sm:inline'>Built to help candidates shine and recruiters hire faster</span>
                            <span className='sm:hidden'>Built for smart hiring</span>
                        </span>
                    </div>

                    {/* 3D Main Heading */}
                    <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight px-4' style={{
                        textShadow: '0 5px 15px rgba(0, 0, 0, 0.8), 0 10px 30px rgba(30, 58, 138, 0.5)',
                        letterSpacing: '-0.02em'
                    }}>
                        Your Skills.
                        <br />
                        <span className='bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent' style={{
                            textShadow: 'none',
                            filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                        }}>
                            The Right Opportunity.
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className='text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4' style={{
                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
                    }}>
                        We are built around you: candidates get clearer visibility and faster callbacks, while recruiters get skill-first, evidence‑based shortlists. We are different because we serve both sides with transparency and real signals, not noise.
                    </p>
                    <div className='max-w-2xl mx-auto mb-10 flex flex-col sm:flex-row gap-3'>
                        <Input
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          onKeyDown={handleKeyPress}
                          placeholder="Search jobs, skills, companies..."
                          className="border-white/20 bg-white/10 text-white placeholder:text-slate-300"
                        />
                        <Button onClick={searchJobHandler} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                            <Search className='w-4 h-4 mr-2' />
                            Search
                        </Button>
                    </div>

                    {/* 3D Stats Section */}
                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto pt-8 sm:pt-12 px-4'>
                        {[
                            { icon: Briefcase, number: 'Smart', label: 'Curated Opportunities', color: 'from-blue-900 to-blue-950' },
                            { icon: Users, number: 'Clear', label: 'Role Fit Signals', color: 'from-blue-800 to-blue-900' },
                            { icon: TrendingUp, number: 'Faster', label: 'Hiring Decisions', color: 'from-blue-900 to-black' }
                        ].map((stat, idx) => (
                            <div 
                                key={idx}
                                className='flex flex-col items-center p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800 transform transition-all duration-300 hover:scale-105 hover:border-blue-800'
                                style={{
                                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                                }}
                            >
                                <div 
                                    className={`flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${stat.color} mb-4 sm:mb-5 border-2 border-blue-700 transform transition-all duration-300 hover:rotate-12`}
                                    style={{
                                        boxShadow: '0 8px 25px rgba(30, 58, 138, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                                    }}
                                >
                                    <stat.icon className='w-7 h-7 sm:w-8 sm:h-8 text-white' style={{ filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))' }} />
                                </div>
                                <div 
                                    className='text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-2'
                                    style={{
                                        textShadow: '0 4px 15px rgba(59, 130, 246, 0.5), 0 2px 5px rgba(0, 0, 0, 0.8)'
                                    }}
                                >
                                    {stat.number}
                                </div>
                                <div className='text-gray-400 font-semibold text-sm sm:text-base'>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection
