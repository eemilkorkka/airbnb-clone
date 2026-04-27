import { API_URL } from "@/constants";
import { Input } from "./Input";
import { PasswordInput } from "./PasswordInput";
import { Button } from "./ui/button";
import { CardHeader } from "./ui/card"
import { Field, FieldLabel, FieldGroup } from "./ui/field";
import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toastSuccess } from "@/lib/toast";
import { createClient } from "@/lib/supabase/browser-client";
import { Spinner } from "./ui/spinner";

interface CreateAccountFormProps {
    Id: string | undefined;
    email: string;
}

export const CreateAccountForm = ({ Id, email }: CreateAccountFormProps) => {

    const datePickerRef = useRef<HTMLInputElement | null>(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const supabase = createClient();
    const router = useRouter();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsLoading(true);

        try {
            const response = await fetch(`${API_URL}/users`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    Id,
                    email,
                    firstName,
                    lastName,
                    dateOfBirth,
                })
            });

            if (response.ok) {
                await supabase.auth.updateUser({
                    password: password
                });

                toastSuccess("Account created successfully!");
                router.push("/");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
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
                    <FieldLabel>Date of birth</FieldLabel>
                    <Field>
                        <Input type="text" defaultValue={datePickerRef.current?.value} label="Select a date" onClick={() => datePickerRef.current?.showPicker()} />
                        <input ref={datePickerRef} type="date" className="opacity-0 absolute" onChange={(e) => setDateOfBirth(e.target.value)} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <FieldLabel>Password</FieldLabel>
                    <Field>
                        <PasswordInput password={password} setPassword={setPassword} />
                    </Field>
                </FieldGroup>
                <Button type="submit" className="py-5.5 bg-rose-500 w-full">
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