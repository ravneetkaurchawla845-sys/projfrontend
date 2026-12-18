import axios from "axios"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"
function ChangePassword() {
    const [uname,setuname] = useState()
    const [currp,setcurrp] = useState()
    const [newp,setnewp] = useState()
    const [cnewp,setcnewp] = useState()
    const navigate = useNavigate();
    const {udata,setudata}=useContext(dataContext)
    async function handleSubmit(e)
    {
        e.preventDefault()
        if(newp===cnewp)
        {
            var apidata = {uname:udata.username,currpass:currp,newpass:newp}
            try 
            {
                const apiresp = await axios.put("https://projbackend-1-yuvq.onrender.com/api/changepassword", apidata,{
                    withCredentials:true
                });
                console.log(apiresp.data)
                if(apiresp.data.success===1)
                {
                    toast.success("Password changed successfully, login again")
                    setudata(null)
                    sessionStorage.clear()
                    navigate("/homepage")
                }
                else if(apiresp.data.success===0)
                {
                    toast.error("Incorrect Password")
                }
                else
                {
                    toast.error("Some error occured, try again")
                }
            } 
            catch (error) 
            {
                console.error(error);
            }
        }
        else
        {
            toast.error("New Password and confirm password doesn't match")
        }
    }
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Change Password</li>
                    </ol>
                </div>
            </div>
               <div className="login">
                <div className="container">
                    <h2>Change Password</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                    <form name="form1" onSubmit={handleSubmit}>
                    <input type="password" name="currpass" placeholder="Current Password" required=" " onChange={(e)=>setcurrp(e.target.value)} />
                    <input type="password" name="newpass" placeholder="New Password" required=" " onChange={(e)=>setnewp(e.target.value)} />
                    <input type="password" name="cnewpass" placeholder="Confirm New Password" required=" " onChange={(e)=>setcnewp(e.target.value)} />
                    <input type="submit" value="Change Password" />
                    </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ChangePassword