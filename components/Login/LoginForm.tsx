"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/Input";
import Image from "next/image";
import AirbnbSymbol from "../../public/Airbnb_Symbol_0.svg";
import { useState } from "react";
import { API_URL, EMAIL_REGEX } from "@/constants";
import { Separator } from "@/components/ui/separator-with-text";
import google from "../../public/google.svg";
import apple from "../../public/apple.svg";
import { SocialLoginIcon } from "../ui/social-login-icon";
import { createClient } from "@/lib/supabase/browser-client";
import { OtpVerify } from "./OtpVerify";
import { Spinner } from "../ui/spinner";
import { CreateAccountForm } from "./CreateAccount";
import { cn } from "@/lib/utils";
import { getUserByEmail } from "@/api/users/users";

const supabase = createClient();

export const LoginForm = () => {

    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [accountExists, setAccountExists] = useState<boolean | null>(null);
    const [authUserId, setAuthUserId] = useState<string | undefined>(undefined);
    const [step, setStep] = useState(0);

    const checkIfAccountExists = async (): Promise<boolean | null> => {
        if (!email) {
            setError("Please enter an email address.");
            return null;
        } else if (!EMAIL_REGEX.test(email)) {
            setError("Please enter a valid email address.");
            return null;
        }

        try {
            const response = await getUserByEmail(email);
            const exists = response.status !== 404;
            setAccountExists(exists);
            return exists;
        } catch (error) {
            setError(error instanceof Error ? error.message : "An unexpected error occurred.");
            return null;
        }
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsLoading(true);

        const exists = await checkIfAccountExists();

        if (exists === null) {
            setIsLoading(false);
            return;
        }

        const { error } = await supabase.auth.signInWithOtp({
            email: email,
            options: {
                shouldCreateUser: !exists,
            }
        });

        if (!error) {
            setStep(1);
        } else {
            setError(error.message);
        }

        setIsLoading(false);
    }

    const handleStepChange = (index: number) => {
        setStep(index);
    }

    return (
        <Card className={cn("justify-center item-center w-full max-w-lg h-fit mt-20 bg-white rounded-3xl ring-0",
            step === 2 && "mt-5"
        )}>
            {step === 0 && (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-4 md:p-12 py-20">
                    <CardHeader className="justify-center items-center gap-2.5">
                        <Image
                            src={AirbnbSymbol}
                            alt="airbnb"
                            width={40}
                            height={40}
                            className="mx-auto"
                        />
                        <h1 className="text-2xl font-semibold text-center">Login or sign up</h1>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        <div className="group space-y-2">
                            <Input
                                name="email"
                                value={email}
                                error={error}
                                label="Email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <p className="hidden group-focus-within:inline text-muted-foreground text-sm">
                                We'll send a confirmation code by email.
                            </p>
                        </div>
                        <Button disabled={isLoading} type="submit" className="w-full py-5.5 bg-airbnb">
                            {isLoading ? (
                                <Spinner className="w-5 h-5" />
                            ) : (
                                "Continue"
                            )}
                        </Button>
                        <Separator />
                        <div className="flex items-center justify-center gap-3">
                            <SocialLoginIcon src={google} />
                            <SocialLoginIcon src={apple} />
                        </div>
                    </CardContent>
                </form>
            )}

            {step === 1 && (
                <OtpVerify
                    email={email}
                    accountExists={accountExists}
                    onStepChange={handleStepChange}
                    onVerificationSuccess={(userId) => setAuthUserId(userId)}
                />
            )}

            {step === 2 && (
                <CreateAccountForm Id={authUserId} email={email} />
            )}
        </Card>
    );
}