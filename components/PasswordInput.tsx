import { useState } from "react";
import { Input } from "./Input";

interface PasswordInputProps {
    password: string;
    setPassword: React.Dispatch<React.SetStateAction<string>>;
}

export const PasswordInput = ({ password, setPassword }: PasswordInputProps) => {

    const [showText, setShowText] = useState(false);

    return (
        <div className="relative">
            <Input
                type={showText ? "text" : "password"}
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <p
                className="absolute top-1/2 -translate-y-1/2 right-4 underline hover:cursor-pointer"
                onClick={() => setShowText(prev => !prev)}
            >
                {showText ? "Hide" : "Show"}
            </p>
        </div>
    );
}