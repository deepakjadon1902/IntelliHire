import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AUTH_API_END_POINT, USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2, Lock, Mail, Phone, User, UserCircle2, Image } from 'lucide-react'

const Signup = () => {
  const [input, setInput] = useState({
    fullname: '',
    email: '',
    phoneNumber: '',
    password: '',
    role: '',
    file: '',
  })

  const { loading, user } = useSelector(store => store.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] })
  }

  const submitHandler = async (e) => {
    e.preventDefault()

    const payload = {
      fullname: input.fullname,
      email: input.email,
      phoneNumber: input.phoneNumber,
      password: input.password,
      role: input.role,
    }

    try {
      dispatch(setLoading(true))
      const res = await axios.post(`${USER_API_END_POINT}/register`, payload, {
        withCredentials: true,
      })
      if (res.data.success) {
        navigate('/login')
        toast.success(
          res.data.message ||
            res.data.messege ||
            'Account created successfully'
        )
      }
    } catch (error) {
      console.log(error)
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.messege ||
          'Registration failed'
      )
    } finally {
      dispatch(setLoading(false))
    }
  }

  const handleGoogleAuth = () => {
    if (!input.role) {
      toast.error('Please select a role')
      return
    }
    const authUrl = `${AUTH_API_END_POINT}/google?role=${encodeURIComponent(
      input.role
    )}`
    window.location.href = authUrl
  }

  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col">
      <Navbar />

      {/* Layered background with metallic / glossy feel */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-20 opacity-80"
          style={{
            backgroundImage: "url('/assets/brand/signup-tech-4k.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-black/20" />
        {/* Deep gradient base - tuned to keep text readable while showing the image */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(2,6,23,0.45)_0,_rgba(2,6,23,0.5)_60%,_rgba(29,78,216,0.4)_90%,_rgba(255,255,255,0.15)_100%)]" />

        {/* Metallic arcs / highlights - 60/30/10 ratio */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-64 w-[120%] rounded-[50%] bg-gradient-to-r from-white/10 via-[#020617]/60 to-[#1d4ed8]/10 blur-3xl opacity-50" />
          <div className="absolute bottom-[-35%] left-1/2 -translate-x-1/2 h-72 w-[130%] rounded-[50%] bg-gradient-to-r from-[#020617]/60 via-[#020617] to-black blur-3xl opacity-80 border-t border-white/5" />
          <div className="absolute inset-y-10 -left-40 w-72 bg-gradient-to-b from-[#020617]/60 via-[#1d4ed8]/30 to-white/10 blur-3xl opacity-70" />
          <div className="absolute inset-y-10 -right-40 w-72 bg-gradient-to-b from-white/10 via-[#020617]/30 to-[#1d4ed8]/10 blur-3xl opacity-70" />
        </div>

        <div
          className="
            relative z-10 w-full
            max-w-6xl
            mx-auto
            px-4 sm:px-6 lg:px-8
            py-8 sm:py-10 lg:py-14
          "
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left – onboarding style message - DARK BG → PURE WHITE TEXT */}
            <div className="space-y-6 lg:space-y-8 hidden lg:block">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white shadow-[0_0_0_1px_rgba(15,23,42,0.8)]">
                Create your account
                <span className="mx-2 h-1 w-1 rounded-full bg-[#020617] shadow-[0_0_10px_rgba(2,6,23,0.9)]" />
                Get started in seconds
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-white">
                Welcome to a hiring experience built around you.
                <span className="block text-white">
                  Show real skills, real projects, and real impact.
                </span>
              </h1>

              <p className="text-sm text-white max-w-md">
                Create an account to build a trusted profile that highlights your
                projects, and collaborate with your team in a secure, modern
                environment.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-white">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#020617] shadow-[0_0_18px_rgba(2,6,23,1)]" />
                  <span>Fast, credible onboarding</span>
                </div>
                <div className="h-4 w-px bg-white/30" />
                <span>Built for professionals & teams</span>
              </div>
            </div>

            {/* Right – signup card - 60/30/10 ratio */}
            <div className="flex justify-center">
              <div
                className="
                  relative
                  w-full max-w-md
                  rounded-[26px]
                  p-[1px]
                  bg-gradient-to-br
                  from-[#020617]/60 via-[#1d4ed8]/30 to-white/10
                  shadow-[0_25px_80px_rgba(15,23,42,0.95)]
                  before:content-['']
                  before:absolute before:inset-[1px]
                  before:rounded-[24px]
                  before:bg-[radial-gradient(circle_at_0%_0%,rgba(2,6,23,0.6),transparent_55%),radial-gradient(circle_at_100%_0%,rgba(29,78,216,0.3),transparent_55%),linear-gradient(to_bottom,rgba(2,6,23,0.95),rgba(2,6,23,0.98))]
                  before:z-[-1]
                "
              >
                <div
                  className="
                    relative
                    rounded-[24px]
                    border border-white/15
                    bg-white/6
                    backdrop-blur-2xl
                    px-5 sm:px-6 md:px-8
                    py-5 sm:py-6 md:py-7
                    shadow-[0_18px_55px_rgba(15,23,42,0.9)]
                    overflow-hidden
                  "
                >
                  <div className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/5 shadow-[inset_0_0_0_0.5px_rgba(2,6,23,0.4)]" />
                  <div className="pointer-events-none absolute -top-20 left-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#020617]/60 via-transparent to-transparent blur-3xl opacity-70" />
                  <div className="pointer-events-none absolute -bottom-24 right-0 h-40 w-40 rounded-full bg-gradient-to-tr from-white/30 via-[#1d4ed8]/30 to-transparent blur-3xl opacity-70" />

                  {/* Header - DARK BG → PURE WHITE TEXT */}
                  <div className="mb-5 sm:mb-6 space-y-2 text-center relative z-10">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      Create your account
                    </h2>
                    <p className="text-xs sm:text-sm text-white">
                      Join in minutes and start getting matched to roles that fit you.
                    </p>
                  </div>

                  {/* Form - DARK BG → PURE WHITE TEXT */}
                  <form
                    onSubmit={submitHandler}
                    className="space-y-4 sm:space-y-5 relative z-10"
                  >
                    <button
                      type="button"
                      onClick={handleGoogleAuth}
                      className="w-full h-12 rounded-md border border-[#dadce0] bg-white text-[#3c4043] shadow-[0_1px_2px_rgba(60,64,67,0.15)] hover:shadow-[0_1px_3px_rgba(60,64,67,0.25)] transition flex items-center justify-center gap-3"
                      style={{ fontFamily: 'Roboto, Arial, sans-serif', fontWeight: 500 }}
                      aria-label="Continue with Google"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 48 48"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.72 1.23 9.22 3.63l6.87-6.87C35.9 2.2 30.3 0 24 0 14.62 0 6.43 5.38 2.48 13.22l7.99 6.21C12.4 13.2 17.74 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.5 24.5c0-1.57-.14-3.08-.4-4.5H24v9h12.7c-.55 2.98-2.22 5.5-4.72 7.2l7.2 5.6c4.2-3.88 6.32-9.6 6.32-17.3z"/>
                        <path fill="#FBBC05" d="M10.47 28.43A14.5 14.5 0 0 1 9.5 24c0-1.55.27-3.05.77-4.43l-7.99-6.21A24 24 0 0 0 0 24c0 3.87.92 7.53 2.56 10.76l7.91-6.33z"/>
                        <path fill="#34A853" d="M24 48c6.3 0 11.9-2.08 15.87-5.64l-7.2-5.6c-2.02 1.36-4.6 2.16-8.67 2.16-6.26 0-11.6-3.7-13.53-9.02l-7.91 6.33C6.43 42.62 14.62 48 24 48z"/>
                      </svg>
                      <span>Continue with Google</span>
                    </button>
                    <div className="flex items-center gap-3 text-white/60 text-[11px]">
                      <div className="h-px flex-1 bg-white/10" />
                      <span>or</span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm text-white flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-blue-300" />
                        Full name
                      </Label>
                      <div className="rounded-xl bg-gradient-to-br from-[#020617]/30 via-[#1d4ed8]/30 to-white/10 p-[1px]">
                        <div className="relative">
                          <User className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                          <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="Your full name"
                            className="
                              bg-black/40
                              border border-[#020617]/70
                              text-white
                              placeholder:text-white/60
                              focus-visible:ring-2
                              focus-visible:ring-[#020617]
                              focus-visible:border-[#020617]
                              rounded-[10px]
                              pl-10
                            "
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm text-white flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-blue-300" />
                        Email
                      </Label>
                      <div className="rounded-xl bg-gradient-to-br from-[#020617]/30 via-[#1d4ed8]/30 to-white/10 p-[1px]">
                        <div className="relative">
                          <Mail className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                          <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="you@example.com"
                            className="
                              bg-black/40
                              border border-[#020617]/70
                              text-white
                              placeholder:text-white/60
                              focus-visible:ring-2
                              focus-visible:ring-[#020617]
                              focus-visible:border-[#020617]
                              rounded-[10px]
                              pl-10
                            "
                            autoComplete="email"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm text-white flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-blue-300" />
                        Phone number
                      </Label>
                      <div className="rounded-xl bg-gradient-to-br from-[#020617]/30 via-[#1d4ed8]/30 to-white/10 p-[1px]">
                        <div className="relative">
                          <Phone className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                          <Input
                            type="text"
                            value={input.phoneNumber}
                            name="phoneNumber"
                            onChange={changeEventHandler}
                            placeholder="8080808080"
                            className="
                              bg-black/40
                              border border-[#020617]/70
                              text-white
                              placeholder:text-white/60
                              focus-visible:ring-2
                              focus-visible:ring-[#020617]
                              focus-visible:border-[#020617]
                              rounded-[10px]
                              pl-10
                            "
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm text-white flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-blue-300" />
                        Password
                      </Label>
                      <div className="rounded-xl bg-gradient-to-br from-[#020617]/30 via-[#1d4ed8]/30 to-white/10 p-[1px]">
                        <div className="relative">
                          <Lock className="w-4 h-4 text-blue-300/80 absolute left-3 top-1/2 -translate-y-1/2" />
                          <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="Create a strong password"
                            className="
                              bg-black/40
                              border border-[#020617]/70
                              text-white
                              placeholder:text-white/60
                              focus-visible:ring-2
                              focus-visible:ring-[#020617]
                              focus-visible:border-[#020617]
                              rounded-[10px]
                              pl-10
                            "
                            autoComplete="new-password"
                            required
                          />
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs text-white mt-1">
                        Use at least 8 characters with a mix of letters and numbers.
                      </p>
                    </div>

                    {/* Role + profile upload row - DARK BG → PURE WHITE TEXT */}
                    <div className="flex flex-col gap-4 sm:gap-3 md:flex-row md:items-center md:justify-between">
                      <div className="flex-1 space-y-1.5 sm:space-y-2">
                        <Label className="text-xs sm:text-sm text-white flex items-center gap-2">
                          <UserCircle2 className="w-3.5 h-3.5 text-blue-300" />
                          Role
                        </Label>
                        <RadioGroup
                          className="
                            flex flex-wrap items-center gap-2.5 mt-1
                            rounded-full
                            bg-black/40
                            border border-[#020617]/30
                            px-2.5 py-2
                            shadow-[inset_0_0_0_1px_rgba(2,6,23,0.35)]
                          "
                        >
                          <label
                            className={`
                              flex items-center gap-1.5 text-[11px] sm:text-xs cursor-pointer
                              px-3 py-1.5 rounded-full
                              transition-all duration-200
                              ${
                                input.role.trim() === 'employee'
                                  ? 'bg-gradient-to-r from-[#020617]/70 via-[#1d4ed8]/20 to-white/5 text-white shadow-[0_6px_18px_rgba(2,6,23,0.8)] border border-white/20'
                                  : 'text-white hover:bg-white/5 hover:border-white/20'
                              }
                            `}
                          >
                            <Input
                              type="radio"
                              name="role"
                              value="employee"
                              checked={input.role.trim() === 'employee'}
                              onChange={changeEventHandler}
                              className="hidden"
                            />
                            <span className="font-medium">Employee</span>
                          </label>

                          <label
                            className={`
                              flex items-center gap-1.5 text-[11px] sm:text-xs cursor-pointer
                              px-3 py-1.5 rounded-full
                              transition-all duration-200
                              ${
                                input.role === 'recruiter'
                                  ? 'bg-gradient-to-r from-[#020617]/70 via-[#1d4ed8]/20 to-white/5 text-white shadow-[0_6px_18px_rgba(2,6,23,0.9)] border border-white/20'
                                  : 'text-white hover:bg-white/5 hover:border-white/20'
                              }
                            `}
                          >
                            <Input
                              type="radio"
                              name="role"
                              value="recruiter"
                              checked={input.role === 'recruiter'}
                              onChange={changeEventHandler}
                              className="hidden"
                            />
                            <span className="font-medium">Recruiter</span>
                          </label>
                        </RadioGroup>
                      </div>

                      <div className="flex-1 space-y-1.5 sm:space-y-2">
                        <Label className="text-xs sm:text-sm text-white flex items-center gap-2">
                          <Image className="w-3.5 h-3.5 text-blue-300" />
                          Profile picture
                        </Label>
                        <div className="rounded-xl bg-gradient-to-br from-[#020617]/30 via-[#1d4ed8]/30 to-white/10 p-[1px]">
                          <Input
                            accept="image/*"
                            type="file"
                            onChange={changeFileHandler}
                            className="
                              cursor-pointer
                              bg-black/40
                              border border-[#020617]/70
                              text-white
                              text-xs sm:text-sm
                              placeholder:text-white/60
                              file:bg-transparent
                              file:border-0
                              file:text-xs
                              file:font-medium
                              file:text-white
                              focus-visible:ring-2
                              focus-visible:ring-[#020617]
                              focus-visible:border-[#020617]
                              rounded-[10px]
                            "
                          />
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-white">
                          Optional, but helps others recognize you.
                        </p>
                      </div>
                    </div>

                    {/* Submit button with ENHANCED metallic water glossy effect */}
                    <div className="pt-1 sm:pt-2">
                      {loading ? (
                        <Button
                          disabled
                          className="
                            w-full
                            relative
                            overflow-hidden
                            bg-gradient-to-r from-[#020617]/70 via-[#1d4ed8]/20 to-white/5
                            text-white
                            border border-white/20
                            shadow-[0_16px_40px_rgba(2,6,23,0.9),inset_0_1px_0_rgba(255,255,255,0.2)]
                            flex items-center justify-center gap-2
                            text-sm
                            py-2.5
                            rounded-xl
                            before:content-['']
                            before:absolute before:inset-0
                            before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent
                            before:blur-sm before:animate-[water_3s_ease-in-out_infinite]
                          "
                        >
                          <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)] opacity-40 translate-x-[-100%] animate-[shine_2.2s_ease-in-out_infinite] z-10" />
                          <Loader2 className="h-4 w-4 animate-spin relative z-20" />
                          <span className="relative z-20">Please wait</span>
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="
                            w-full
                            relative
                            overflow-hidden
                            bg-[conic-gradient(from_140deg_at_10%_0%,#020617_0,#020617_60%,#1d4ed8_90%,white_100%)]
                            text-white
                            border border-white/20
                            shadow-[0_18px_45px_rgba(2,6,23,1),0_0_0_1px_rgba(255,255,255,0.1),inset_0_1px_0_rgba(255,255,255,0.15)]
                            hover:shadow-[0_26px_70px_rgba(2,6,23,1),0_0_0_1px_rgba(255,255,255,0.2),inset_0_2px_0_rgba(255,255,255,0.25)]
                            hover:-translate-y-[1px]
                            transition-all duration-200
                            text-sm
                            py-2.5
                            rounded-xl
                            before:content-['']
                            before:absolute before:inset-0
                            before:bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.3),transparent_50%)]
                            before:blur-xl before:opacity-0 hover:before:opacity-100
                            before:transition-all before:duration-300 before:scale-150
                          "
                        >
                          <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.5),transparent)] opacity-0 hover:opacity-60 translate-x-[-100%] hover:animate-[shine_1.8s_ease-in-out] pointer-events-none z-10" />
                          <span className="relative z-20 font-semibold tracking-wide">Sign up</span>
                        </Button>
                      )}
                    </div>

                    {/* Footer - DARK BG → PURE WHITE TEXT */}
                    <div className="pt-1 sm:pt-2 text-center text-xs sm:text-sm text-white">
                      <span>Already have an account? </span>
                      <Link
                        to="/login"
                        className="text-white hover:text-white/90 hover:underline underline-offset-4 font-medium"
                      >
                        Log in
                      </Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Mobile welcome message - DARK BG → PURE WHITE TEXT */}
            <div className="mt-8 lg:hidden text-center space-y-3">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white">
                Create your account
              </div>
              <h2 className="text-xl font-semibold text-white">
                Start fresh with a new profile.
              </h2>
              <p className="text-xs text-white max-w-sm mx-auto">
                Sign up in moments and access your workspace from any device, anywhere.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced keyframes for metallic water glossy effects */}
      <style>
        {`
          @keyframes shine {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(120%); }
            100% { transform: translateX(120%); }
          }
          @keyframes water {
            0%, 100% { transform: translateX(-100%) scaleX(1); }
            50% { transform: translateX(100%) scaleX(1.1); }
          }
        `}
      </style>
    </div>
  )
}

export default Signup

