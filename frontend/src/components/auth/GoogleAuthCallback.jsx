import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { useDispatch } from 'react-redux'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const GoogleAuthCallback = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    const error = searchParams.get('error')
    if (error) {
      toast.error(decodeURIComponent(error))
      navigate('/login')
      return
    }

    const loadUser = async () => {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/me`, {
          withCredentials: true,
        })
        if (res.data?.success) {
          dispatch(setUser(res.data.user))
          toast.success('Signed in with Google')
          navigate('/')
          return
        }
        throw new Error('No user')
      } catch (err) {
        console.log(err)
        toast.error('Google sign-in failed')
        navigate('/login')
      }
    }

    loadUser()
  }, [dispatch, navigate, searchParams])

  return (
    <div className="workspace-page flex min-h-screen items-center justify-center text-sm font-medium text-black">
      Finishing Google sign-in...
    </div>
  )
}

export default GoogleAuthCallback
