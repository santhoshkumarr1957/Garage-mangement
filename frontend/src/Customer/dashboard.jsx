import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
function Dashboard() {
    const navigate = useNavigate()
    const location =useLocation()
    const[logindata,setLogindata]=useState("")
    function displaydata(){
        setLogindata(location.state)
        console.log(logindata)
    }
    const [count,setCount] = useState(0)
    useEffect(()=>{
        setLogindata(location.state)
        console.log(logindata)
    }, )
    const checkendpoint =async () =>{
        const response = await API.get("/api/get")
        console.log(response.data)
        navigate('/myvehicles')
    }
    return ( 
        <button onClick={checkendpoint}>Test Backend</button>
     );
}

export default Dashboard;