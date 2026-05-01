import { Language } from "./Languages";

type Guid = string & { readonly __brand: 'Guid' };

export type User = {
    id: Guid;
    firstName: string;
    lastName: string;
    image: string;
    optionalUserInfo: OptionalUserInfo | null;
    dateOfBirth: Date;
    createdAt: Date;
    updatedAt: Date;
}

export type OptionalUserInfo = {
    id: Guid;
    userId: Guid;
    school: string | null;
    travel: string | null;
    work: string | null;
    pets: string | null;
    showDecadeBorn: boolean;
    mostUselessSkill: string | null;
    funFact: string | null;
    spendTooMuchTimeOn: string | null;
    favoriteSongInHighSchool: string | null;
    biographyTitle: string | null;
    obsessedWith: string | null;
    languages: Language[] | null;
    location: string | null;
}