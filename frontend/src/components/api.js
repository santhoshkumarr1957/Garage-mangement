import axios from "axios"
const API = axios.create({
    baseURL:"https://garage-mangement-hkuv.vercel.app/"
})
export default API;