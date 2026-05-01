import { Switch } from '@/components/ui/switch';
import { useUser } from '@/hooks/useUser';
import { toDecade } from '@/lib/utils';
import { useState } from 'react';

export const ShowDecadeBornSwitch = () => {
    const { data: user } = useUser();
    const [isChecked, setIsChecked] = useState(user?.optionalUserInfo?.showDecadeBorn ?? false);

    return (
        <div className="flex items-center justify-between pb-8">
            <div>
                <p className="text-base">Show the decade I was born</p>
                <span className="text-muted-foreground">Born in the {toDecade(new Date(user?.dateOfBirth ?? 0).getFullYear())}</span>
            </div>
            <Switch checked={isChecked} onCheckedChange={setIsChecked} />
            <input
                type="checkbox"
                name="showDecadeBorn"
                className="absolute opacity-0"
                checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)}
            />
        </div>
    );
}