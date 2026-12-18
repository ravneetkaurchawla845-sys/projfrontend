import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { Link} from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"
function OrderSummary() {
    const {udata}=useContext(dataContext)
    const [orderdata,setorderdata] = useState({})
    async function fetchOrderDetails()
    {
        try 
        {
            const apiresp = await axios.get(`${process.env.REACT_APP_API_URL}/api/fetchordersummary?uname=${udata.username}`)
            if(apiresp.data.success===1)
            {
                setorderdata(apiresp.data.ordersdata)
            }
            else if(apiresp.data.success===0)
            {
                toast.error("Unable to get details")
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
    useEffect(()=>
    {
        if(udata!==null)
        {
            fetchOrderDetails()
        }
    },[udata])
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Order Summary</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Order Summary</h2>
                    Thanks for shopping on our website.<br/>Your order number is {orderdata._id}<br/>
                    Your total bill is Rs.{orderdata.billamt}/-<br/>
                    Your shipping address is as follows:-<br/>{orderdata.address}

                  
                </div>
            </div>
        </>
    )
}
export default OrderSummary