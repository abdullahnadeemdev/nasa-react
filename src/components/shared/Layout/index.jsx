import { useEffect, useState } from "react";
import { mars } from "../../../assets/images";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import axios from "axios";

const index = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // const axios = require("axios").defaults;

  const handleDisplayModeal = () => {
    setShowModal(!showModal);
  };

  useEffect(() => {
    async function fetchApiData() {
      const NASA_KEY = import.meta.env.VITE_NASA_API_KEY;

      axios
        .get("https://api.nasa.gov/planetary/apod" + `?api_key=${NASA_KEY}`)
        .then((res) => {
          const apiData = res.data;
          setData(apiData);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
    fetchApiData();
  }, []);

  return (
    <>
      <div className="flex bg-[#030615] h-screen relative">
        {data ? (
          <div className="flex flex-col">
            <img
              src={data?.hdurl || mars}
              alt="Mars Rover"
              className="w-screen h-full flex-1 object-cover"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center flex-1 text-white">
            <i className="fa-solid fa-gear opacity-50 text-3xl animate-spin "></i>
          </div>
        )}

        {showModal && (
          <Sidebar data={data} handleDisplayModeal={handleDisplayModeal} />
        )}

        {data && (
          <Footer data={data} handleDisplayModeal={handleDisplayModeal} />
        )}
      </div>
    </>
  );
};

export default index;
