import React from 'react'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Loader2, Lock, Mail, User } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '@/store/authStaore'
import { toast } from 'sonner'

const Signup = () => {
    const [loading, setLoading] = React.useState(false);
    const { isAuthenticated, user, register: registerUser, } = useAuthStore();
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const res = await registerUser(data);
            if (res.success) {
                toast.success(res.message || 'Registration successful!', {
                    duration: 3000
                });
                setTimeout(() => {
                    navigate('/verify-email');
                }, 3000);
            } else {
                toast.error(res.error || 'Registration failed!');
            }
        } catch (error) {
            console.error('An error occurred during registration:', error);
            toast.error('An error occurred during registration.');
        } finally {
            setLoading(false);
        }
    };


    //Extra check to prevent authenticated users from accessing the signup page
    if (isAuthenticated && user) {
        return (
            <Navigate to="/" replace />
        )
    }

    return (
        <div className="w-full h-full flex items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className={'text-xl! font-semibold'}>Create an account</CardTitle>
                    <CardDescription className={'text-sm'}>
                        Enter your email below to create your account
                    </CardDescription>
                    <CardAction>
                        <Link to="/login">
                            <Button variant="link" className={'text-sm'}>Log In</Button>
                        </Link>
                    </CardAction>
                </CardHeader>
                <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                    <CardContent>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name" className={'text-sm'}>Name</Label>
                                <InputGroup className={'px-1 py-5 rounded-full'}>
                                    <InputGroupInput {...register('name', {
                                        required: 'Name is required',
                                        minLength: {
                                            value: 3,
                                            message: 'Name must be at least 3 characters'
                                        }
                                    })} className={'text-base! pl-2.5!'} placeholder="e.g. John Doe" required />
                                    <InputGroupAddon align='inline-start'>
                                        <User className='shrink-0 size-5' />
                                    </InputGroupAddon>
                                </InputGroup>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email" className={'text-sm'}>Email</Label>
                                <InputGroup className={'px-1 py-5 rounded-full'}>
                                    <InputGroupInput {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^\S+@\S+$/i,
                                            message: 'Invalid email address'
                                        }
                                    })} className={'text-base! pl-2.5!'} placeholder="m@example.com" required />
                                    <InputGroupAddon align='inline-start'>
                                        <Mail className='shrink-0 size-5' />
                                    </InputGroupAddon>
                                </InputGroup>
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password" className={'text-sm'}>Password</Label>

                                </div>
                                <InputGroup className={'px-1 py-5 rounded-full'}>
                                    <InputGroupInput
                                        type="password"
                                        {...register('password', {
                                            required: 'Password is required',
                                            minLength: {
                                                value: 8,
                                                message: 'Password must be at least 8 characters'
                                            }
                                        })} className={'text-base! pl-2.5!'} placeholder="••••••••" required />
                                    <InputGroupAddon align='inline-start'>
                                        <Lock className='shrink-0 size-5' />
                                    </InputGroupAddon>
                                </InputGroup>
                                {/* <Input id="password" type="password" required placeholder="••••••••" /> */}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button disabled={loading} type="submit" className="w-full text-base py-5 cursor-pointer rounded-full" size="lg">
                            {
                                !loading ? 'Sign Up' : <><Loader2 className='animate-spin' size={20} /> Signing Up...
                                </>
                            }
                        </Button>
                        <div className='mt-2 text-sm'>
                            <p>Already have an account? <Link to="/login"><Button variant='link' className={'p-0 cursor-pointer text-sm'}>Log in</Button></Link></p>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div >
    )
}

export default Signup