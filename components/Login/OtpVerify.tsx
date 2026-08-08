import { CardHeader } from "../ui/card";
import { ArrowLeft } from 'lucide-react';

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";

import { useState, useTransition } from "react";
import { Button } from "../ui/button";
import { createClient } from "@/lib/supabase/browser-client";
import { useRouter } from "next/navigation";
import { Spinner } from "../ui/spinner";
import { getQueryClient } from "@/lib/getQueryClient";
import { ErrorAlert } from "../ui/custom/ErrorAlert";

interface OtpVerifyProps {
    email: string;
    accountExists: boolean | null;
    onStepChange: (index: number) => void;
    onVerificationSuccess?: (userId: string | undefined) => void;
}

const supabase = createClient();
const queryClient = getQueryClient();

export const OtpVerify = ({ email, accountExists, onStepChange, onVerificationSuccess }: OtpVerifyProps) => {

    const [verificationCode, setVerificationCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        startTransition(async () => {
            const { data, error } = await supabase.auth.verifyOtp({
                email: email,
                token: verificationCode,
                type: "email"
            });

            if (error) {
                setError(error.message);
            } else {
                onVerificationSuccess?.(data.user?.id);
                if (accountExists) {
                    router.push("/");
                    router.refresh();
                    queryClient.invalidateQueries({ queryKey: ["authenticated-user"] });
                } else {
                    onStepChange(2);
                }
            }
        });
    }

    const handleResendCode = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        const { error } = await supabase.auth.signInWithOtp({
            email
        });

        if (error) {
            setError(error.message);
        } else {
            setError(null);
        }
    }

    return (
        <>
            <CardHeader>
                <ArrowLeft className="size-5 hover:cursor-pointer" onClick={() => onStepChange(0)} />
            </CardHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-4 md:px-12 pt-14 justify-center items-center">
                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold text-center">Confirm it&apos;s you</h1>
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
                    {error && <ErrorAlert error={error} />}
                    <div className="flex items-center justify-center gap-2">
                        <p>Didn&apos;t get it?</p>
                        <button type="button" onClick={handleResendCode} className="underline font-semibold hover:cursor-pointer">Send a new code</button>
                    </div>
                </div>
                <Button disabled={!verificationCode.trim() || isPending} type="submit" className="w-full py-5.5 mt-35">
                    {!isPending && "Continue"}
                    {isPending && <Spinner />}
                </Button>
            </form>
        </>
    );
}