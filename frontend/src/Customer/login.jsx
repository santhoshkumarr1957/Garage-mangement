import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {jwtDecode} from "jwt-decode"
import API from '../components/api'


function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const[formdata,setFormdata]=useState({
    email:"",
    password:""
  })
  function handlechange(e){
    setFormdata({
        ...formdata,
        [e.target.name]:e.target.value
    })
  }

  const formsubmit = async(e) => {
    e.preventDefault();
    try{
      const response=await API.post("api/auth/loginuser",formdata)
      
      if(response.data.success===true)
      {
        const decode = jwtDecode(response.data.token)
        localStorage.setItem("token", response.data.token)
        if(decode.role === "admin"){
          alert("Login Successful")
          navigate("/admin",{state:response.data.userdata})
        }
        else{
        alert("Login Successful")
        navigate("/dashboard",{state:response.data.userdata})
        }
      }
    }
    catch(error)
    {
      console.log(error.response?.data || error.message);
    }
  };
  const r =()=>{
    navigate('/register')
  }
  return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 ">
            <div className="max-w-md bg-white p-8 border border-gray-100 rounded-xl w-full">
                <h2 className="text-2xl font-bold text-center mb-5">Garage Management Login</h2>
                <form onSubmit={formsubmit}>
                    <div>
                        <label htmlFor='email'>Email:</label>
                        <input type='email' required placeholder='Enter your email' id='email' name='email' onChange={handlechange} className="w-full border border-grey-100 rounded-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 px-3 py-2 mb-4"/>
                    </div>
                    <div>
                        <label htmlFor='password'>Password:</label>
                        <input type='password' required placeholder='Enter your password' id='password' name='password' onChange={handlechange} className="w-full border border-grey-100 rounded-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 px-3 py-2 mb-4"/>
                    </div>
                    <button type='button' className="bg-transparent text-green-600 hover:text-green-800 px-80 py-1 pb-3 cursor-pointer" onClick={r}>register?</button>
                    <button type='submit'className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-sm cursor-pointer" >sign in</button>
                </form>
            </div>
        </div>
    )
}

export default App
