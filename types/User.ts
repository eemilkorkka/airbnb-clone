import { Language } from "./Languages";

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    image: string;
    optionalUserInfo: OptionalUserInfo | null;
    dateOfBirth: Date;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateUserDto = {
    id: string | undefined;
    email: string | undefined;
    firstName: string;
    lastName: string
    dateOfBirth: Date;
}

export type OptionalUserInfo = {
    id: string;
    userId: string;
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