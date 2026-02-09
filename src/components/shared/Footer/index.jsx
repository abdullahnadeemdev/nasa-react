import React from "react";

const index = ({ handleDisplayModeal, data }) => {
  return (
    <div className="absolute left-0 bottom-0 w-screen text-white flex  justify-around p-4 z-1">
      <div className="absolute inset-0 bg-linear-to-t from-[#030615] to-transparent opacity-90"></div>

      <div className="flex flex-col gap-2">
        <h6 className="font-light text-lg">The APOD Project</h6>
        <h2 className="font-semibold text-2xl">{data?.title}</h2>
      </div>
      <button
        className="bg-transparent border-0 outline-0 text-white p-4 hover:opacity-[0.7] hover:cursor-pointer duration-200 z-0"
        onClick={handleDisplayModeal}
      >
        <i className="fa-solid fa-circle-info text-xl"></i>
      </button>
    </div>
  );
};

export default index;
