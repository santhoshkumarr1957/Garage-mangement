import { useEffect } from "react";
import { useState } from "react";
import API from "../components/api";
function Customer() {
    const[cd,setcd] = useState([])
    useEffect( ()=>{
        const getdata = async()=>{
        try{
            const token = localStorage.getItem("token")
            const response = await API.get("/api/users/getusers",{
            headers:{
            Authorization: `Bearer ${token}`
            }})
            if(response.data.success === true){
                setcd(response.data.data)
                
            }
            else{
                
                console.log("there is no data")
            }
        }catch(error){
            console.log(error.response.data)
        }
        }
        getdata()
    }, [])

        const handledelete = async (userID) => {
    try {
      const response = await API.delete(`/api/user/delete/${userID}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success === true) {
        alert("User deleted");
        getdata();
      } else {
        console.log(response.data);
      }
    } catch (error) {
      console.log(error.response.data);
    }
  }

    return ( 
        <>
        {cd.length>0?(
            <>
            <h1>Customers</h1>
        <table>
            <thead>
                <tr>
                <th>s.no</th>
                <th>Customer Name</th>
                <th>Customer Mail</th>
                <th>Customer Age</th>
                <th>Customer id</th>
                </tr>
            </thead>
            <tbody>
                {cd.map((user,index)=>(
                    <tr key={user._id}>
                        <td>{index+1}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.age}</td>
                        <td>{user._id}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>):(<div>done</div>)}
        </>
     );
}

export default Customer;