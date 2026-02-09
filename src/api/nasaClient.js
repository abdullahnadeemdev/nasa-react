import axios from "axios";

const nasaClient = axios.create({
  baseURL: "https://api.nasa.gov/planetary",
});

nasaClient.interceptors.request.use((config) => {
  const NASA_KEY = import.meta.env.VITE_NASA_API_KEY;

  config.params = {
    ...config.params,
    api_key: NASA_KEY,
  };

  return config;
});

export default nasaClient;
