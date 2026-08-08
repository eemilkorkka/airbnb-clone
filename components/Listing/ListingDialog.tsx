import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Listing } from "@/types/Listing";
import { format } from "date-fns/format";
import { Images } from 'lucide-react';
import Link from "next/link";

export const ListingDialog = ({ listing }: { listing: Listing }) => {
    const coverPhoto = listing.photos.find(photo => photo.isCover)?.url;
    const creationDate = format(new Date(listing.createdAt), "PPP");

    return (
        <Dialog>
            <DialogTrigger nativeButton={true} render={
                <button className="space-y-4 w-full max-w-[380px] hover:cursor-pointer">
                    <div className="relative">
                        {coverPhoto ? (
                            <Image
                                src={coverPhoto}
                                width={230}
                                height={230}
                                alt="Listing cover photo"
                                className="rounded-3xl aspect-square object-cover w-full h-auto"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        ) : (
                            <div className="rounded-3xl aspect-square bg-foreground/20 w-full" />
                        )}
                        {!listing.isCompleted && (
                            <Badge variant="secondary" className="absolute top-4 left-4 p-4 flex items-center justify-center gap-2">
                                <div data-icon="inline-start" className="ml-2 size-2 bg-orange-500 rounded-full"></div>
                                In progress
                            </Badge>
                        )}
                    </div>
                    <div className="flex flex-col items-start">
                        <p className="font-semibold">{listing.title ?? `Your listing started ${creationDate}`}</p>
                        {listing.location && <p className="text-muted-foreground">Home in {listing.location.city}, {listing.location.country}</p>}
                    </div>
                </button>
            }>
            </DialogTrigger>
            <DialogContent className="ring-0 rounded-4xl">
                <div className="relative mx-auto mt-8">
                    {coverPhoto ? (
                        <Image
                            src={coverPhoto}
                            width={140}
                            height={140}
                            alt="Listing cover photo"
                            className="rounded-lg aspect-square object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    ) : (
                        <div className="flex justify-center items-center rounded-lg aspect-square bg-foreground/20 w-full size-30">
                            <Images className="size-10 text-white" />
                        </div>
                    )}
                </div>
                <div className="flex flex-col items-center">
                    <p className="font-semibold">{listing.title ?? `Your listing started ${creationDate}`}</p>
                    {listing.location && <div className="text-muted-foreground">Home in {listing.location.city}, {listing.location.country}</div>}
                </div>
                <Link href={`/hosting/listings/editor/${listing.id}/details/photo-tour`}>
                    <Button className="py-5.5 w-full">Edit listing</Button>
                </Link>
                <Button variant="secondary" className="py-5.5">
                    <Trash />
                    Remove listing
                </Button>
            </DialogContent>
        </Dialog>
    );
}