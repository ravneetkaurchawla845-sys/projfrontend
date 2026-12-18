import axios from "axios"
import {  useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"
function UpdateStatus() {
    const navigate = useNavigate();
    const [params] = useSearchParams()
    const oid = params.get("oid")
    const curstatus = params.get("currst")
    const [newst,setnewst] = useState();

    async function handleSubmit(e)
    {
        e.preventDefault()
        var apidata = {id:oid,newstatus:newst}
        try 
        {
            const apiresp = await axios.put(`${process.env.REACT_APP_API_URL}/api/updatestatus`, apidata,{
                withCredentials:true
            });
            if(apiresp.data.success===1)
            {
                toast.success("Status updated successfully")
                navigate("/vieworders")
            }
            else if(apiresp.data.success===0)
            {
                toast.error("Problem while updating status")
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
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Update Status</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Update Status</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <b>Order ID :-</b> {oid}<br/><br/>
                        <b>Current Status :- </b> {curstatus}<br/><br/>
                        <form name="form1" onSubmit={handleSubmit}>
                            <select name="newst" className="form-control" onChange={(e)=>setnewst(e.target.value)}>
                                <option value="">Choose New Status</option>
                                <option>Confirmed</option>
                                <option>Packed</option>
                                <option>Shipped</option>
                                <option>In-Transit</option>
                                <option>Out for Delivery</option>
                                <option>Delivered</option>
                                <option>Not Accepted</option>
                                <option>Cancelled</option>
                            </select>
                            <input type="submit" value="Update Status" />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default UpdateStatus