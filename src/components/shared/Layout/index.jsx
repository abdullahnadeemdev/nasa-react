import { useEffect, useState } from "react";
import { mars } from "../../../assets/images";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import nasaClient from "../../../api/nasaClient";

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
      setLoading(true);
      try {
        const res = await nasaClient.get("/apod");
        setData(res.data);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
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
