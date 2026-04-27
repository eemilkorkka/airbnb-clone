type Guid = string & { readonly __brand: 'Guid' };

export type User = {
    id: Guid;
    firstName: string;
    lastName: string;
    image: string;
    dateOfBirth: Date;
    createdAt: Date;
    updatedAt: Date;
}