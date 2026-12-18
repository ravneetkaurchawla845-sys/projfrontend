import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify";
import myaxois from "../api/axios";
function LIstofMembers() {
    const [userdata,setuserdata] = useState([])
    async function fetchAllUsers()
    {
        try 
        {
            const apiresp = await myaxois.get(`https://projbackend-1-yuvq.onrender.com/api/getallmembers`)
            if(apiresp.data.success===1)
            {
                setuserdata(apiresp.data.udata)
            }
            else if(apiresp.data.success===0)
            {
                toast.info("No members found")
                setuserdata([])
            }
            else
            {
                toast.error("Problem while searching, try again")
            }
        } 
        catch (error) 
        {
            console.error(error);
        }
    }
    useEffect(()=>
    {
        fetchAllUsers()
    },[])
    async function handleDelete(uid)
    {
        var choice=window.confirm("Are you sure to delete?")
        try 
        {
            if(choice===true)
            {
                const apiresp = await axios.delete(`https://projbackend-1-yuvq.onrender.com/api/delmember?mid=${uid}`,{
                    withCredentials:true
                });
                if(apiresp.data.success===1)
                {
                    toast.success("User deleted successfully")
                    fetchAllUsers()
                }
                else if(apiresp.data.success===0)
                {
                    toast.info("User not deleted")
                }
                else
                {
                    toast.error("Some error occured, try again")
                }
            }
        } 
        catch (error) 
        {
            console.error(error);
        }
    }
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">List of Members</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    {
                        userdata.length>0?
                        <>
                             <h2>List of Members</h2><br/>
                             <table className="timetable_sub">
                                <tbody>
                                    <tr>
                                        <th>Sr No</th>
                                        <th>Name</th>
                                        <th>Phone</th>
                                        <th>Username</th>
                                        <th>User Type</th>
                                        <th>Delete</th>
                                    </tr>
                                    {
                                        userdata.map((udata,i)=>
                                            <tr key={i}>
                                                <td>{i+1}</td>
                                                <td>{udata.name}</td>
                                                <td>{udata.phone}</td>
                                                <td>{udata.username}</td>
                                                <td>{udata.usertype}</td>
                                                <td><button className="btn btn-danger" onClick={()=>handleDelete(udata._id)}>Delete</button></td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                             </table><br/>
                             {userdata.length} members found
                        </>:null
                    }
                   
                <div id="loader" style={{display:"none"}}><img src="/images/loader.gif" alt="Loading..."/>
                </div>
                </div>
            </div>
        </>
    )
}

export default LIstofMembers