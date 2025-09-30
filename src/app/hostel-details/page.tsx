import React from "react";

const fetchHostelData = async (): Promise<Response> => {
  const data = await fetch(
    "https://gostops.com/api/core/hostel-detail/bengalurusb-hostel/"
  );
  return data;
};
const page = async () => {
  const data = await fetchHostelData();
  console.log(await data.json());
  return <div>page</div>;
};

export default page;
