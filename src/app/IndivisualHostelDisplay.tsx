import React from "react";
import Image from "next/image";
//This component takes data and displays the indivisual hotels
interface HostelDisplayProps {
  city: string;
  display_name: string;
  image: string;
  price: number;
  state: string;
}
const HostelDisplay = ({
  city,
  display_name,
  image,
  price,
  state,
}: HostelDisplayProps) => {
  return (
    <div className="relative w-full aspect-[4/4] sm:aspect-[4/5] overflow-hidden rounded-lg shadow-md group ">
      <Image
        src={image}
        alt={display_name}
        fill
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
      />

      <span className="absolute top-2 left-2 bg-black/40 text-white text-xs font-semibold px-2 py-1 rounded">
        From ₹{price}/ night
      </span>

      <div className="absolute bottom-2 left-2 px-2 py-1 rounded ">
        <p className="text-gray-100 text-xl font-semibold ">{display_name}</p>
        <p className="text-md text-gray-200">{state}</p>
      </div>
    </div>
  );
};

export default HostelDisplay;
