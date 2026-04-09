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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Loader2, Lock, Mail, User } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '@/store/authStaore'
import { toast } from 'sonner'

const Login = () => {
    const [loading, setLoading] = React.useState(false);
    const { isAuthenticated, user, login } = useAuthStore()
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate()

    const onSubmit = async (data) => {
        console.log(data);
        
        setLoading(true);
        try {
            const res = await login(data);
            if (res.success) {
                toast.success(res.message || 'Login successful!', {
                    duration: 3000
                });
                setTimeout(() => {
                    navigate('/')
                }, 3000)
            } else {
                toast.error(res.error || 'Login failed!');
            }
        } catch (error) {
            console.error('An error occurred during login:', error);
            toast.error('An error occurred during login.');
        } finally {
            setLoading(false);
        }
    };

    if (isAuthenticated && user) {
        return (
            <Navigate to="/" replace />
        )
    }

    return (
        <div className="w-full h-full flex items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className={'text-xl! font-semibold'}>Log in to your account</CardTitle>
                    <CardDescription className={'text-sm'}>
                        Enter your email and password to access your account
                    </CardDescription>
                    <CardAction>
                        <Link to="/signup">
                            <Button variant="link" className={'text-sm'}>Sign Up</Button>
                        </Link>
                    </CardAction>
                </CardHeader>
                <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                    <CardContent>
                        <div className="flex flex-col gap-6">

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
                                loading ?
                                    <div className='flex items-center gap-2'>
                                        <Loader2 className="animate-spin" />
                                        Logging in...
                                    </div>
                                    : 'Login'
                            }
                        </Button>
                        <div className='mt-2 text-sm'>
                            <p>Don't have an account? <Link to="/signup"><Button variant='link' className={'p-0 cursor-pointer text-sm'}>Sign up</Button></Link></p>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div >
    )
}

export default Login