import { CardHeader } from "../ui/card";
import { ArrowLeft } from 'lucide-react';

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";

import { useState } from "react";
import { Button } from "../ui/button";
import { createClient } from "@/lib/supabase/browser-client";
import { useRouter } from "next/navigation";

interface OtpVerifyProps {
    email: string;
    accountExists: boolean | null;
    onStepChange: (index: number) => void;
    onVerificationSuccess?: (userId: string | undefined) => void;
}

export const OtpVerify = ({ email, accountExists, onStepChange, onVerificationSuccess }: OtpVerifyProps) => {

    const [verificationCode, setVerificationCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const { data, error } = await supabase.auth.verifyOtp({
            email: email,
            token: verificationCode,
            type: "email"
        });

        if (error) {
            setError(error.message);
        } else {
            onVerificationSuccess?.(data.user?.id);
            accountExists ? router.push("/") : onStepChange(2);
            accountExists && router.refresh();
        }
    }

    return (
        <>
            <CardHeader>
                <ArrowLeft className="size-5 hover:cursor-pointer" onClick={() => onStepChange(0)} />
            </CardHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-4 md:p-12 pt-14 pb-8 justify-center items-center">
                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold text-center">Confirm it's you</h1>
                    <p className="text-muted-foreground text-center text-base">We sent a code to {email}.</p>
                </div>
                <div className="space-y-4">
                    <InputOTP onChange={setVerificationCode} maxLength={6}>
                        <InputOTPGroup>
                            <InputOTPSlot index={0} aria-invalid={!!error} />
                            <InputOTPSlot index={1} aria-invalid={!!error} />
                            <InputOTPSlot index={2} aria-invalid={!!error} />
                        </InputOTPGroup>
                        <InputOTPSeparator />
                        <InputOTPGroup>
                            <InputOTPSlot index={3} aria-invalid={!!error} />
                            <InputOTPSlot index={4} aria-invalid={!!error} />
                            <InputOTPSlot index={5} aria-invalid={!!error} />
                        </InputOTPGroup>
                    </InputOTP>
                    <p className="text-center">Didn't get it? <span className="underline font-semibold">Send a new code</span></p>
                </div>
                <Button disabled={!verificationCode.trim()} type="submit" className="w-full py-5.5 mt-35">
                    Continue
                </Button>
            </form>
        </>
    );
}