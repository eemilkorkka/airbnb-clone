import {
    MapControls,
    Map,
    MapMarker,
    MarkerContent,
    MarkerPopup
} from "@/components/ui/map";

import { Home } from "lucide-react";
import { Card } from "../../ui/card";
import { cn } from "@/lib/utils";

interface ListingMapProps {
    longLat: [number, number];
    address?: string;
    className?: string;
    showMapControls?: boolean;
}

export default function ListingMap({ longLat, address, className, showMapControls = true }: ListingMapProps) {
    return (
        <Card className={cn("h-120 p-0 overflow-hidden", className)}>
            <Map center={longLat} zoom={longLat[0] !== 0 && longLat[1] !== 0 ? 11 : 1}>
                {showMapControls && <MapControls />}
                {longLat[0] !== 0 && longLat[1] !== 0 && (
                    <MapMarker longitude={longLat[0]} latitude={longLat[1]}>
                        <MarkerContent>
                            <div className="flex items-center justify-center bg-airbnb size-12 rounded-full border-2 border-white shadow-lg">
                                <Home className="text-white" />
                            </div>
                        </MarkerContent>
                        <MarkerPopup>
                            <div className="space-y-1">
                                <p className="text-foreground font-medium">{address}</p>
                                <p className="text-muted-foreground text-xs">
                                    {longLat[1]}, {longLat[0]}
                                </p>
                            </div>
                        </MarkerPopup>
                    </MapMarker>
                )}
            </Map>
        </Card>
    );
}