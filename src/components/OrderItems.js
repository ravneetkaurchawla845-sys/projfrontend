import axios from "axios";
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "react-toastify";
import { dataContext } from "../App";
function OrderItems() {
    const {udata}=useContext(dataContext)
    const [params] = useSearchParams();
    const oid = params.get("oid")
    const [odata,setodata] = useState([])
    async function fetchOrderItems()
    {
        try 
        {
            const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/getorderitems?orderid=${oid}`,
                {
                    withCredentials:true
                }
            )
            if(apiresp.data.success===1)
            {
                setodata(apiresp.data.items)
            }
            else if(apiresp.data.success===0)
            {
                setodata([])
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
        fetchOrderItems()
    },[])


    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Order Items</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    {
                        odata.length>0?
                        <>
                             <h2>Order Items</h2><br/>
                             <table className="timetable_sub">
                                <tbody>
                                    <tr>
                                        <th>Picture</th>
                                        <th>Name</th>
                                        <th>Rate</th>
                                        <th>Quantity</th>
                                        <th>Total Cost</th>
                                    </tr>
                                    {
                                        odata.map((data,i)=>
                                            <tr key={i}>
                                                <td><img src={`https://projbackend-1-yuvq.onrender.com/uploads/${data.picname}`} 
                                                height='150'
                                                alt={data.prodname}
                                                /></td>
                                                <td>{data.prodname}</td>
                                                <td>{data.rate}</td>
                                                <td>{data.qty}</td>
                                                <td>{data.tcost}</td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                             </table><br/>
                        </>:null
                    }
                   

                </div>
            </div>
        </>
    )
}
export default OrderItems