"use client";

import { API_URL } from "@/constants";
import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toastError, toastSuccess } from "@/lib/toast";
import { createClient } from "@/lib/supabase/browser-client";
import { Input } from "../Input";
import { Spinner } from "../ui/spinner";
import { CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "../PasswordInput";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"


interface CreateAccountFormProps {
    Id?: string | undefined;
    email?: string;
}

export const CreateAccountForm = ({ Id, email }: CreateAccountFormProps) => {

    const supabase = createClient();
    const router = useRouter();

    const datePickerRef = useRef<HTMLInputElement | null>(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsLoading(true);

        try {
            const { data: { session } } = await supabase.auth.getSession();

            const response = await fetch(`${API_URL}/users`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${session?.access_token}`
                },
                body: JSON.stringify({
                    id: Id ? Id : session?.user.id,
                    email: email ? email : session?.user.email,
                    firstName,
                    lastName,
                    dateOfBirth,
                })
            });

            if (response.ok) {
                await supabase.auth.updateUser({
                    password: password,
                    data: {
                        has_onboarded: true
                    }
                });

                toastSuccess("Account created successfully!");
                router.push("/");
                router.refresh();
            }
        } catch (error) {
            toastError("Something went wrong, try again later.");
        } finally {
            setIsLoading(false);
        }
    }

    const handlePasswordInputChange = (password: string) => {
        setPassword(password);
    }

    return (
        <div className="overflow-y-scroll">
            <CardHeader className="mt-8">
                <h1 className="text-2xl font-semibold text-center">Let's create your account</h1>
                <p className="text-muted-foreground text-center text-base">
                    This information is required to book or host.
                </p>
            </CardHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-4 md:px-12 justify-center items-center">
                <FieldGroup>
                    <FieldLabel>Name</FieldLabel>
                    <Field>
                        <Input label="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </Field>
                    <Field>
                        <Input label="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <Field>
                        <FieldLabel>Date of birth</FieldLabel>
                        <Input type="text" value={dateOfBirth} label="Select a date" onClick={() => datePickerRef.current?.showPicker()} readOnly />
                        <input ref={datePickerRef} value={dateOfBirth} type="date" className="opacity-0 absolute" onChange={(e) => setDateOfBirth(e.target.value)} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <Field>
                        <FieldLabel>Password</FieldLabel>
                        <PasswordInput password={password} onChange={handlePasswordInputChange} />
                    </Field>
                </FieldGroup>
                <Button type="submit" className="py-5.5 bg-airbnb w-full">
                    {isLoading ? (
                        <Spinner className="w-5 h-5" />
                    ) : (
                        "Create account"
                    )}
                </Button>
            </form>
        </div>
    );
}