export const guestTypes = [
    {
        index: 0,
        type: "Adults",
        ageSpecification: "Age 13+",
        minValue: 1
    },
    {
        index: 1,
        type: "Children",
        ageSpecification: "Ages 2-12",
        minValue: 0
    },
    {
        index: 2,
        type: "Infants",
        ageSpecification: "Under 2",
        minValue: 0
    }
];

export type Guests = {
    adults: number;
    children: number;
    infants: number;
}