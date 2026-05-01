import { LanguagesSelection } from '@/components/Profile/Edit/LanguagesSelection';
import { ShowDecadeBornSwitch } from '@/components/Profile/Edit/ShowDecadeBornSwitch';

import {
    Balloon,
    BookMarked,
    Briefcase,
    Clock,
    Globe,
    GraduationCap,
    Heart,
    Languages,
    Lightbulb,
    MusicIcon,
    PawPrint,
    Wand,
    Salad,
    TentTree,
    ShoppingBag,
    Binoculars,
    Footprints,
    Landmark,
    Dumbbell,
    Camera,
    CookingPot,
    Coffee,
    Clapperboard,
    Wine,
} from 'lucide-react';
import { title } from 'process';


export const DIALOG_ITEMS = [
    {
        id: 1, title: "Where did you go to school?", body: "Whether it’s home school, high school, or trade school, name the school that made you who you are.", label: "Where I went to school:", name: "school"
    },
    {
        id: 2, title: "Where have you always wanted to travel?", body: "Whether it's on your bucket list or your short list, tell us a place you can't wait to visit.", label: "Where I've always wanted to go:", name: "travel"
    },
    {
        id: 3, title: "What do you do for work?", body: "Tell us what your profession is. If you don’t have a traditional job, tell us your life’s calling. Example: Nurse, parent to four kids, or retired surfer. Where is this shown?", label: "My work:", name: "work", maxLength: 20
    },
    {
        id: 4, title: "Do you have any pets in your life?", body: "Share any pets you have and their names. Example: My calico cat Whiskers, or Leonardo my speedy turtle.", label: "Pets:", name: "pets"
    },
    {
        id: 5, title: "Decade you were born", body: "Don't worry, other people won't be able to see your exact birthday.", content: <ShowDecadeBornSwitch />, name: "showDecadeBorn",
    },
    {
        id: 6, title: "What’s your most useless skill?", body: "Share a surprising but pointless talent you have. Example: Shuffling cards with one hand.", label: "My most useless skill:", name: "mostUselessSkill"
    },
    {
        id: 7, title: "What's a fun fact about you?", body: "Share something unique or unexpected about you. Example: I was in a music video or I’m a juggler.", label: "My fun fact:", name: "funFact"
    },
    {
        id: 8, title: "What do you spend too much time doing?", body: "Share an activity or hobby you spend lots of free time on. Example: Watching cat videos or playing chess.", label: "I spend too much time:", name: "spendTooMuchTimeOn"
    },
    {
        id: 9, title: "What was your favorite song in high school?", body: "However embarrassing, share the tune you listened to on repeat as a teenager.", label: "My favorite song in high school:", name: "favoriteSongInHighSchool"
    },
    {
        id: 10, title: "What would your biography title be?", body: "If someone wrote a book about your life, what would they call it? Example: Born to Roam or Chronicles of a Dog Mom.", label: "My biography title would be:", name: "biographyTitle"
    },
    {
        id: 11, title: "What are you obsessed with?", body: "Share whatever you can’t get enough of—in a good way. Example: Baking rosemary focaccia.", label: "I'm obsessed with:", name: "obsessedWith"
    },
    {
        id: 12, title: "Languages you speak", name: "languages", content: <LanguagesSelection />
    },
    {
        id: 13, title: "Where do you live?", body: "Share where you currently call home. Example: Seattle, WA or a small town in Italy.", label: "Where I live:", name: "location"
    }
];

export const BUTTONS = [
    {
        id: 1, title: "Where I went to school", icon: <GraduationCap className="size-6" />, name: "school"
    },
    {
        id: 2, title: "Where I've always wanted to go", icon: <Globe className="size-6" />, name: "travel"
    },
    {
        id: 3, title: "My work", icon: <Briefcase className="size-6" />, name: "work"
    },
    {
        id: 4, title: "Pets", icon: <PawPrint className="size-6" />, name: "pets"
    },
    {
        id: 5, title: "Decade I was born", icon: <Balloon className="size-6" />, name: "showDecadeBorn"
    },
    {
        id: 6, title: "My most useless skill", icon: <Wand className="size-6" />, name: "mostUselessSkill"
    },
    {
        id: 7, title: "My fun fact", icon: <Lightbulb className="size-6" />, name: "funFact"
    },
    {
        id: 8, title: "I spend too much time", icon: <Clock className="size-6" />, name: "spendTooMuchTimeOn"
    },
    {
        id: 9, title: "My favorite song in high school", icon: <MusicIcon className="size-6" />, name: "favoriteSongInHighSchool"
    },
    {
        id: 10, title: "My biography title would be", icon: <BookMarked className="size-6" />, name: "biographyTitle"
    },
    {
        id: 11, title: "Im obsessed with", icon: <Heart className="size-6" />, name: "obsessedWith"
    },
    {
        id: 12, title: "Languages I speak", icon: <Languages className="size-6" />, name: "languages"
    },
    {
        id: 13, title: "Where I live", icon: <Globe className="size-6" />, name: "location"
    }
];

export const INTEREST_TOGGLES = [
    {
        id: 1, title: "Food scenes", icon: <Salad className="size-6" />
    },
    {
        id: 2, title: "Ourdoors", icon: <TentTree className="size-6" />
    },
    {
        id: 3, title: "Live music", icon: <MusicIcon className="size-6" />
    },
    {
        id: 4, title: "Shopping", icon: <ShoppingBag className="size-6" />
    },
    {
        id: 5, title: "Local culture", icon: <Binoculars className="size-6" />
    },
    {
        id: 6, title: "Animals", icon: <PawPrint className="size-6" />
    },
    {
        id: 7, title: "Walking", icon: <Footprints className="size-6" />
    },
    {
        id: 8, title: "Museums", icon: <Landmark className="size-6" />
    },
    {
        id: 9, title: "Fitness", icon: <Dumbbell className="size-6" />
    },
    {
        id: 10, title: "Photography", icon: <Camera className="size-6" />
    },
    {
        id: 11, title: "Cooking", icon: <CookingPot className="size-6" />
    },
    {
        id: 12, title: "Coffee", icon: <Coffee className="size-6" />
    },
    {
        id: 13, title: "Movies", icon: <Clapperboard className="size-6" />
    },
    {
        id: 14, title: "Wine", icon: <Wine className="size-6" />
    },
    {
        id: 15, title: "Reading", icon: <BookMarked className="size-6" />
    },
    {
        id: 16, title: "History", icon: <Globe className="size-6" />
    }
];
