import HostelDisplay from "./IndivisualHostelDisplay";
const fetchActiveHotels = async () => {
  //Implement try-catch and error handling in this component
  const data = await fetch(
    "https://gostops.com/api/core/get-all-hostels-with-tags/"
  );
  const jsonData = await data.json();
  return jsonData;
};
import React from "react";

const CombinedHotelsDisplay = async () => {
  const hostelsData = await fetchActiveHotels();
  console.log(hostelsData);
  return (
    <div className="font-sans grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-center justify-items-center min-h-screen  gap-4 gap-x-4 ">
      {hostelsData?.data?.hostels?.map((item) => (
        <HostelDisplay
          city={item.city}
          display_name={item.display_name}
          image={item.image}
          price={item.price}
          state={item.state}
          key={item.id}
        />
      ))}
    </div>
  );
};

export default CombinedHotelsDisplay;
