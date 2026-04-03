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
import { Link } from 'react-router-dom'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Lock, Mail, User } from 'lucide-react'

const Login = () => {
    return (
        <div className="w-full h-full flex items-center justify-center">
            <Card className="w-full max-w-sm py-4!">
                <CardHeader>
                    <CardTitle className={'text-lg'}>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email and password to access your account
                    </CardDescription>
                    <CardAction>
                        <Link to="/signup">
                            <Button variant="link">Sign Up</Button>
                        </Link>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <InputGroup className={'px-1 py-5'}>
                                    <InputGroupInput className={'text-base! pl-2.5!'} placeholder="m@example.com" required />
                                    <InputGroupAddon align='inline-start'>
                                        <Mail className='shrink-0 size-5' />
                                    </InputGroupAddon>
                                </InputGroup>
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>

                                </div>
                                <InputGroup className={'px-1 py-5'}>
                                    <InputGroupInput className={'text-base! pl-2.5!'} placeholder="••••••••" required />
                                    <InputGroupAddon align='inline-start'>
                                        <Lock className='shrink-0 size-5' />
                                    </InputGroupAddon>
                                </InputGroup>
                                {/* <Input id="password" type="password" required placeholder="••••••••" /> */}
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button type="submit" className="w-full text-base py-5 cursor-pointer" size="lg">
                        Login
                    </Button>
                    <div className='mt-2'>
                        <p>Don't have an account? <Link to="/signup"><Button variant='link' className={'p-0 cursor-pointer'}>Sign up</Button></Link></p>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}

export default Login