import axios from "axios";

const request = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
    withCredentials: true,
    headers: {
        Accept: "application/json",
    },
});

console.log("NEXT_PUBLIC_API_BASE_URL: ", process.env.NEXT_PUBLIC_API_BASE_URL);
console.log("NEXT_PUBLIC_STATIC_URL: ", process.env.NEXT_PUBLIC_STATIC_URL);

export default request;
