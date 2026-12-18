import axios from "axios";
import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify";
function SearchUser() {
    const [em,setem] = useState();
    const [userdata,setuserdata] = useState({})
    const [flag,setflag] = useState(false)
    async function handleSubmit(e)
    {
        e.preventDefault()
        try 
        {
            const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/getuserbyemail/${em}`)
            if(apiresp.data.success===1)
            {
                setflag(true)
                setuserdata(apiresp.data.udata)
            }
            else if(apiresp.data.success===0)
            {
                toast.info("User not found")
                setuserdata({})
                setflag(false)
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
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Search User</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Search User</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handleSubmit}>
                            <input type="email" placeholder="Email Address" required=" " onChange={(e)=>setem(e.target.value)} />
                            <input type="submit" value="Search User" /><br/>
                            {
                            flag===true?
                            <>
                                Name:-{userdata.name}<br/>
                                Phone:- {userdata.phone}
                            </>:null
                            }
                        </form>
                    </div>

                </div>
            </div>
        </>
    )
}
export default SearchUser