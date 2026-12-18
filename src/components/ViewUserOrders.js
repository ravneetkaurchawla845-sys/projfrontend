import axios from "axios";
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify";
import { dataContext } from "../App";
function ViewUserOrders() {
    const [ordersdata,setordersdata] = useState([])
    const navigate = useNavigate()
    const {udata}=useContext(dataContext)
    async function fetchUserOrders()
    {
        try 
        {
            const apiresp = await axios.get(`${process.env.REACT_APP_API_URL}/api/getuserorders?un=${udata.username}`,{
                withCredentials:true
            });
            if(apiresp.data.success===1)
            {
                setordersdata(apiresp.data.ordersdata)
            }
            else if(apiresp.data.success===0)
            {
                toast.info("No orders found")
                setordersdata([])
            }
            else
            {
                toast.error("Error Occured, try again")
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
            fetchUserOrders()
        }
    },[udata])

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">List of Orders</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    {
                        ordersdata.length>0?
                        <>
                             <h2>List of Orders</h2><br/>
                             <table className="timetable_sub">
                                <tbody>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Order Date</th>
                                        <th>Address</th>
                                        <th>Bill Amount</th>
                                        <th>Payment Mode</th>
                                        <th>Status</th>
                                    </tr>
                                    {
                                        ordersdata.map((data,i)=>
                                            <tr key={i}>
                                                <td><Link to={`/orderitems?oid=${data._id}`}>{data._id}</Link></td>
                                                <td>{data.orderdate}</td>
                                                <td>{data.address}</td>
                                                <td>{data.billamt}</td>
                                                <td>{data.pmode}</td>
                                                <td>{data.status}</td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                             </table><br/>
                             {ordersdata.length} orders found
                        </>:null
                    }
                   

                </div>
            </div>
        </>
    )
}
export default ViewUserOrders