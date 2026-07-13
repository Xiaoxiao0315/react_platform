import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";

const http:AxiosInstance = axios.create({
    baseURL:"https://www.demo.com",
    timeout:5000
})

http.interceptors.request.use((config:InternalAxiosRequestConfig)=>{
    return config;
})

http.interceptors.response.use((response:AxiosResponse)=>{
    return response.data;
})

export default http;