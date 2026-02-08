import React from "react";

const index = ({ handleDisplayModeal, data }) => {
  return (
    <div className="fixed inset-0 flex flex-col text-white z-10 ml-10 sm:relative sm:inset-0 sm:min-w-[20%] shadow-[0_0_40px_10px #030615] bg-[#030615] ">
      <div className="opacity-60 "></div>
      <div className="z-15 relative flex h-screen w-full sm:max-w-200 flex-col gap-4 p-4 overflow-y-scroll ml-auto  ">
        <h2 className="text-xl font-semibold tracking-wide border-b border-white/10 pb-4">
          {data?.title || "NASA Project"}
        </h2>
        <div className="flex-1 flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-white/40">
            Description
          </p>
          <p className="text-sm leading-relaxed text-gray-300 font-light">
            {data?.explanation || "Loading space details..."}
          </p>
        </div>
        <button
          className="bg-transparent text-white border-0 outline-0 mr-auto hover:cursor-pointer duration-200 hover:opacity-[0.7] p-4"
          onClick={handleDisplayModeal}
        >
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default index;
