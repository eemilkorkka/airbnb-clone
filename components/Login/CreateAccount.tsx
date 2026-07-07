"use client";

import { useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toastError, toastSuccess } from "@/lib/toast";
import { createClient } from "@/lib/supabase/browser-client";
import { Spinner } from "../ui/spinner";
import { CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/custom/Input";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"
import { CreateUserDto } from "@/types/User";
import { createUser } from "@/api/users";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { createAccountFormSchema } from "@/lib/schema";
import { PasswordInput } from "../ui/custom/PasswordInput";
import { useQueryClient } from "@tanstack/react-query";

interface CreateAccountFormProps {
    id?: string | undefined;
    email?: string | undefined;
}

const supabase = createClient();

export const CreateAccountForm = ({ id, email }: CreateAccountFormProps) => {
    const router = useRouter();
    const queryClient = useQueryClient();
    const datePickerRef = useRef<HTMLInputElement | null>(null);
    const [isPending, startTransition] = useTransition();

    const form = useForm<z.infer<typeof createAccountFormSchema>>({
        resolver: zodResolver(createAccountFormSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            dateOfBirth: "",
            password: ""
        }
    });

    const onSubmit = (data: z.infer<typeof createAccountFormSchema>) => {
        startTransition(async () => {
            const claimsData = await supabase.auth.getClaims();

            if (!claimsData?.data?.claims) {
                toastSuccess("Unathorized.");
                return;
            }
            
            const { data: { session } } = await supabase.auth.getSession();

            const user: CreateUserDto = {
                id: id ?? session?.user.id,
                email: email ?? session?.user.email,
                firstName: data.firstName,
                lastName: data.lastName,
                dateOfBirth: new Date(data.dateOfBirth)
            }

            try {
                await createUser(session?.access_token, user);

                const { error } = await supabase.auth.updateUser({
                    password: data.password,
                    data: { has_onboarded: true }
                });

                if (error) throw error;

                toastSuccess("Account created successfully!");
                queryClient.invalidateQueries({ queryKey: ["authenticated-user"] });
                router.push("/");
                router.refresh();
            } catch (error) {
                toastError(error instanceof Error ? error.message : "An error occurred while creating your account. Please try again.");
            }
        });
    }

    return (
        <div className="overflow-y-auto">
            <CardHeader className="mt-8">
                <h1 className="text-2xl font-semibold text-center">Let&apos;s create your account</h1>
                <p className="text-muted-foreground text-center text-base">
                    This information is required to book or host.
                </p>
            </CardHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-8 p-4 md:px-12 justify-center items-center">
                <FieldGroup>
                    <FieldLabel>Name</FieldLabel>
                    <Controller
                        control={form.control}
                        name="firstName"
                        render={({ field, fieldState }) => (
                            <Field>
                                <Input
                                    {...field}
                                    id="firstName"
                                    label="First name"
                                    aria-invalid={fieldState.invalid}
                                    autoComplete="off"
                                    error={fieldState.error?.message}
                                />
                            </Field>
                        )}
                    />
                    <Controller
                        control={form.control}
                        name="lastName"
                        render={({ field, fieldState }) => (
                            <Field>
                                <Input
                                    {...field}
                                    id="lastName"
                                    label="Last name"
                                    aria-invalid={fieldState.invalid}
                                    autoComplete="off"
                                    error={fieldState.error?.message}
                                />
                            </Field>
                        )}
                    />
                </FieldGroup>
                <FieldGroup>
                    <Controller
                        control={form.control}
                        name="dateOfBirth"
                        render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel>Date of birth</FieldLabel>
                                <Input
                                    type="text"
                                    label="Select a date"
                                    value={field.value}
                                    onClick={() => datePickerRef.current?.showPicker()}
                                    error={fieldState.error?.message}
                                    readOnly
                                />
                                <input
                                    ref={datePickerRef}
                                    value={field.value}
                                    type="date"
                                    onChange={(e) => form.setValue("dateOfBirth", e.target.value)}
                                    className="opacity-0 absolute"
                                />
                            </Field>
                        )}
                    />
                </FieldGroup>
                <FieldGroup>
                    <Controller
                        control={form.control}
                        name="password"
                        render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel>Password</FieldLabel>
                                <PasswordInput
                                    {...field}
                                    password={field.value}
                                    error={fieldState.error?.message}
                                />
                            </Field>
                        )}
                    />
                </FieldGroup>
                <Button disabled={isPending || !form.formState.isValid} type="submit" className="py-5.5 bg-airbnb w-full">
                    {isPending ? (
                        <Spinner className="w-5 h-5" />
                    ) : (
                        "Create account"
                    )}
                </Button>
            </form>
        </div>
    );
}