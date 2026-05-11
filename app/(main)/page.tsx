import { Listing } from "@/components/Listing/Listing";
import test from "../../public/test.avif";

export default function Home() {
  return (
    <div className="py-10 px-12">
      <Listing 
        image={test.src}
        title="Apartment in Saint-Germain-des-Pres"
        dates="Apr 23 - 25"
        host="Individual host"
        price="491"
        rating="4.76"
      />
    </div>
  );
}
