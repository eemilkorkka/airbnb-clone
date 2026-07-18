import { Counter } from "@/components/ui/custom/Counter";
import { guestTypes, Guests as GuestsType } from "@/types/Guests";

interface GuestsProps {
    guests: GuestsType;
    setGuests: (guests: GuestsType) => void;
}

export const Guests = ({ guests, setGuests }: GuestsProps) => {
    
    const increment = (type: keyof GuestsType) => {
        setGuests({
            ...guests,
            [type]: guests[type] + 1
        });
    }

    const decrement = (type: keyof GuestsType) => {
        setGuests({
            ...guests,
            [type]: guests[type] - 1
        });
    }
    
    return (
        <div className="p-2 divide-y">
            {guestTypes.map((guestType) => {
                const guestKey = guestType.type.toLowerCase() as keyof typeof guests;

                return (
                    <div key={guestType.index} className="flex justify-between items-center p-4">
                        <div className="flex flex-col">
                            <div className="font-semibold text-base">{guestType.type}</div>
                            <div className="text-base text-muted-foreground">{guestType.ageSpecification}</div>
                        </div>
                        <Counter
                            value={guests[guestKey]}
                            onIncrement={() => {
                                increment(guestKey);
                            }} onDecrement={() => {
                                decrement(guestKey);
                            }}
                        />
                    </div>
                )
            })}
        </div>
    );
}