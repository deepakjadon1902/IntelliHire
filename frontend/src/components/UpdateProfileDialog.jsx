import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2, Mail, Phone, User, FileText, Image, Info } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.auth);

    const [input, setInput] = useState({
        fullname: user?.fullname || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        resume: null,
        profilePhoto: null
    });
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, [e.target.name]: file })
    }

    useEffect(() => {
        if (!open) return;
        setInput({
            fullname: user?.fullname || "",
            email: user?.email || "",
            phoneNumber: user?.phoneNumber || "",
            bio: user?.profile?.bio || "",
            resume: null,
            profilePhoto: null
        });
    }, [open, user]);

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("bio", input.bio);
        if (input.resume) {
            formData.append("resume", input.resume);
        }
        if (input.profilePhoto) {
            formData.append("profilePhoto", input.profilePhoto);
        }
        try {
            setLoading(true);
            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                withCredentials: true,
                timeout: 20000
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                setOpen(false);
                return;
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Failed to update profile");
        } finally{
            setLoading(false);
        }
    }



    return (
        <div>
            <Dialog open={open}>
                <DialogContent className="sm:max-w-[425px]" onInteractOutside={() => setOpen(false)}>
                    <DialogHeader>
                        <DialogTitle>Update Profile</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={submitHandler}>
                        <div className='grid gap-4 py-4'>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="fullname" className="text-right flex items-center justify-end gap-2">
                                    <User className="w-4 h-4 text-blue-500" />
                                    Name
                                </Label>
                                <div className="col-span-3 relative">
                                    <User className="w-4 h-4 text-blue-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <Input
                                        id="fullname"
                                        name="fullname"
                                        type="text"
                                        value={input.fullname}
                                        onChange={changeEventHandler}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="email" className="text-right flex items-center justify-end gap-2">
                                    <Mail className="w-4 h-4 text-blue-500" />
                                    Email
                                </Label>
                                <div className="col-span-3 relative">
                                    <Mail className="w-4 h-4 text-blue-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={input.email}
                                        onChange={changeEventHandler}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="phoneNumber" className="text-right flex items-center justify-end gap-2">
                                    <Phone className="w-4 h-4 text-blue-500" />
                                    Number
                                </Label>
                                <div className="col-span-3 relative">
                                    <Phone className="w-4 h-4 text-blue-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <Input
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        type="tel"
                                        value={input.phoneNumber}
                                        onChange={changeEventHandler}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="bio" className="text-right flex items-center justify-end gap-2">
                                    <Info className="w-4 h-4 text-blue-500" />
                                    Bio
                                </Label>
                                <div className="col-span-3 relative">
                                    <Info className="w-4 h-4 text-blue-500/70 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <Input
                                        id="bio"
                                        name="bio"
                                        value={input.bio}
                                        onChange={changeEventHandler}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label className="text-right flex items-center justify-end gap-2">
                                    <Info className="w-4 h-4 text-blue-500" />
                                    Auto Extract
                                </Label>
                                <p className="col-span-3 text-xs text-gray-500">
                                    Upload resume to auto-generate skills, experience, strengths, weakness, and feedback.
                                </p>
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="resume" className="text-right flex items-center justify-end gap-2">
                                    <FileText className="w-4 h-4 text-blue-500" />
                                    Resume
                                </Label>
                                <Input
                                    id="resume"
                                    name="resume"
                                    type="file"
                                    accept="application/pdf"
                                    onChange={fileChangeHandler}
                                    className="col-span-3"
                                />
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="profilePhoto" className="text-right flex items-center justify-end gap-2">
                                    <Image className="w-4 h-4 text-blue-500" />
                                    Photo
                                </Label>
                                <Input
                                    id="profilePhoto"
                                    name="profilePhoto"
                                    type="file"
                                    accept="image/*"
                                    onChange={fileChangeHandler}
                                    className="col-span-3"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            {
                                loading ? <Button className="w-full my-4"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full my-4">Update</Button>
                            }
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default UpdateProfileDialog
