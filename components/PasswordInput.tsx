import { useState } from "react";
import { Input } from "./Input";

interface PasswordInputProps {
    password: string;
    error?: string | null;
    onChange: (password: string) => void;
}

export const PasswordInput = ({ password, error, onChange }: PasswordInputProps) => {

    const [showText, setShowText] = useState(false);

    return (
        <Input
            type={showText ? "text" : "password"}
            label="Password"
            value={password}
            onChange={(e) => onChange(e.target.value)}
            error={error}
            children={(
                <p
                    className="absolute top-1/2 -translate-y-1/2 right-4 underline hover:cursor-pointer"
                    onClick={() => setShowText(prev => !prev)}
                >
                    {showText ? "Hide" : "Show"}
                </p>
            )}
        />
    );
}