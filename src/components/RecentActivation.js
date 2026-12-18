import axios from "axios";
import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify";
function RecentActivation () {
    const [em,setem] = useState();
   async function handleSubmit(e)
    {
        e.preventDefault()
        try 
        {
            const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/resendactmail?uname=${em}`)
            if(apiresp.data.success===1)
            {
                toast.success(apiresp.data.message)
            }
            else if(apiresp.data.success===0)
            {
                toast.error(apiresp.data.message)
            }
            else
            {
                toast.error(apiresp.data.message)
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
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Search User</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Resend Activation Mail</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handleSubmit}>
                            <input type="email" placeholder="Email Address" required=" " onChange={(e)=>setem(e.target.value)} />
                            <input type="submit" value="Submit" /><br/>
                            
                        </form>
                    </div>

                </div>
            </div>
        </>
    )
}
export default RecentActivation