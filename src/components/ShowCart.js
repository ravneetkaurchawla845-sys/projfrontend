import axios from "axios";
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify";
import { dataContext } from "../App";
function ShowCart() {
    const {udata}=useContext(dataContext)
    const [cdata,setcdata] = useState([])
    const [gtotal,setgtotal] = useState()
    const navigate = useNavigate();
    async function fetchCart()
    {
        try 
        {
            const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/getcart?uname=${udata.username}`,{
                withCredentials:true
            })
            if(apiresp.data.success===1)
            {
                setcdata(apiresp.data.cartdata)
            }
            else if(apiresp.data.success===0)
            {
                setcdata([])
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
            fetchCart()
        }
    },[udata])

    useEffect(()=>
    {
        if(cdata.length>0)
        {
            var gtot=0
            for(var x=0;x<cdata.length;x++)
            {
                gtot=gtot+Number(cdata[x].tcost);
                //gtot=6300+361.5=6661.5
            }
            setgtotal(gtot)
        }
    },[cdata])



    async function handleDelete(id)
    {
        var choice=window.confirm("Are you sure to delete?")
        try 
        {
            if(choice===true)
            {
                const apiresp = await axios.delete(`https://projbackend-1-yuvq.onrender.com/api/deletecartitem/${id}`,{
                    withCredentials:true
                })
                if(apiresp.data.success===1)
                {
                    toast.success("Item removed from cart successfully")
                    fetchCart()
                }
                else if(apiresp.data.success===0)
                {
                    toast.info("Item not deleted")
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

    function handleCheckout()
    {
        sessionStorage.setItem("tbill",gtotal)
        navigate("/checkout")
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Your Cart</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    {
                        cdata.length>0?
                        <>
                             <h2>Your shopping cart</h2><br/>
                             <table className="timetable_sub">
                                <tbody>
                                    <tr>
                                        <th>Picture</th>
                                        <th>Name</th>
                                        <th>Rate</th>
                                        <th>Quantity</th>
                                        <th>Total Cost</th>
                                        <th>Delete</th>
                                    </tr>
                                    {
                                        cdata.map((data,i)=>
                                            <tr key={i}>
                                                <td><img src={`https://projbackend-1-yuvq.onrender.com/uploads/${data.picname}`} height='150'/></td>
                                                <td>{data.prodname}</td>
                                                <td>{data.rate}</td>
                                                <td>{data.qty}</td>
                                                <td>{data.tcost}</td>
                                                <td><button className="btn btn-danger" onClick={()=>handleDelete(data._id)}>Delete</button></td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                             </table><br/>
                             {cdata.length} item(s) found in your cart<br/><br/>
                             Total Bill is Rs.{gtotal}/-
                             <br/><br/>
                             <button className="btn btn-primary" onClick={handleCheckout}>Checkout</button>
                        </>:<h2>No items added in cart</h2>
                    }
                   

                </div>
            </div>
        </>
    )
}
export default ShowCart