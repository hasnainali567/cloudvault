import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Loader2, RefreshCwIcon } from 'lucide-react'
import { useAuthStore } from '@/store/authStaore'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import { Link, Navigate } from 'react-router-dom'

const Verify = () => {
    const [loading, setLoading] = useState(false);
    const { isAuthenticated, user } = useAuthStore()
    const needVerification = localStorage.getItem('needVerification');
    const [value, setValue] = useState('');


    if (!needVerification) {
        return <Navigate to={'/login'} />
    }

    const onSubmit = () => {
        setLoading(true);
        console.log(value);
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };

    const resendCode = () => {
        setLoading(true);
        console.log();
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };

    if (isAuthenticated && user) {
        return (
            <Navigate to="/" replace />
        )
    }

    return (
        <div className="w-full h-full flex items-center justify-center">
            <Card className="mx-auto max-w-md">
                <CardHeader className="pb-2">
                    <CardTitle className="text-xl font-semibold">Verify your login</CardTitle>
                    <CardDescription>
                        Enter the verification code we sent to your email address:{" "}
                        <span className="font-medium">m@example.com</span>.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-2">
                    {/* Label + Resend row */}
                    <div className="flex items-center justify-between">
                        <label htmlFor="otp-verification" className="text-sm font-medium">
                            Verification code
                        </label>
                        <Button variant="outline" size="sm" disabled={loading} onClick={resendCode}>
                            <RefreshCwIcon className="mr-1.5 h-3.5 w-3.5" />
                            Resend Code
                        </Button>
                    </div>

                    {/* OTP input */}
                    <div className="flex justify-center">
                        <InputOTP value={value} onChange={(value) => setValue(value)} maxLength={6} id="otp-verification" required>
                            <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:text-xl">
                                <InputOTPSlot index={0} />
                                <InputOTPSlot index={1} />
                                <InputOTPSlot index={2} />
                            </InputOTPGroup>
                            <InputOTPSeparator className="mx-2" />
                            <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:text-xl">
                                <InputOTPSlot index={3} />
                                <InputOTPSlot index={4} />
                                <InputOTPSlot index={5} />
                            </InputOTPGroup>
                        </InputOTP>
                    </div>

                    {/* Lost access link */}
                    <p className="text-sm text-muted-foreground">
                        <Link to="/resend-code" className="underline underline-offset-4 hover:text-primary transition-colors">
                            I no longer have access to this email address.
                        </Link>
                    </p>

                    {/* Submit button */}
                    <Button
                        disabled={loading}
                        type="submit"
                        className="w-full rounded-full py-5 text-base cursor-pointer my-4 mb-2 "
                        size="lg"
                        onClick={onSubmit}
                    >
                        {loading ? (
                            <><Loader2 className="animate-spin mr-2" size={18} />Verifying...</>
                        ) : 'Verify'}
                    </Button>

                    {/* Footer text */}
                    <p className="text-center text-sm text-muted-foreground">
                        Having trouble signing in?{" "}
                        <a href="#" className="underline underline-offset-4 hover:text-primary transition-colors">
                            Contact support
                        </a>
                    </p>
                </CardContent>
            </Card>
        </div >
    )
}

export default Verify