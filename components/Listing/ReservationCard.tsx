import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";

export const ReservationCard = () => {
    return (
        <Card className="sticky top-50">
            <CardHeader className="text-xl font-semibold">
                Add dates for prices
            </CardHeader>
            <CardContent>
                
            </CardContent>
            <CardFooter className="bg-transparent border-none">
                <Button className="bg-airbnb rounded-full py-5 w-full">Reserve</Button>
            </CardFooter>
        </Card>
    );
}