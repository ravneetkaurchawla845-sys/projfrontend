import axios from "axios"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"
function Checkout() {
    const [addr,setaddr] = useState()
    const [flag,setflag] = useState(false)
    const navigate = useNavigate();
    const {udata}=useContext(dataContext)
    async function handleSubmit(e)
    {
        e.preventDefault()
        var pmode=""
        if(flag===false)
        {
            pmode="Cash on Delivery"
        }
        else
        {
            pmode="Card Payment"
        }
        var apidata = {uname:udata.username,addr,billamt:sessionStorage.getItem("tbill"),pmode}
        try 
        {
            const apiresp = await axios.post("https://projbackend-1-yuvq.onrender.com/api/saveorder", apidata,{
                withCredentials:true,
            });
            if(apiresp.data.success===1)
            {
                navigate("/ordersummary")
            }
            else if(apiresp.data.success===0)
            {
                toast.error("Error while placing order, try again")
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
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Login Page</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <h2>Checkout</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handleSubmit}>

                            Total Bill is Rs.{sessionStorage.getItem("tbill")}/-<br/><br/>   

                            <textarea name="saddr" className="form-control" placeholder="Shipping Address" onChange={(e)=>setaddr(e.target.value)}></textarea><br/>
                            
                            Choose Payment Mode<br/>

                            <label><input type="radio" value="cod" name="pmode" onChange={()=>setflag(false)}/>Cash on Delivery</label>&nbsp;
                            <label><input type="radio" value="card" name="pmode" onChange={()=>setflag(true)}/>Debit / Credit Card</label>
                            <br/><br/>
                            {
                                flag?
                                <div>
                                    <input type="text" name="ccno" placeholder="Card Number"/><br/>
                                    <input type="text" name="hname" placeholder="Holder Name"/>
                                    <input type="password" name="cvv" placeholder="CVV"/><br/>
                                    <input type="text" name="ccno" placeholder="Expiry"/>
                                </div>:null
                            }

                            <input type="submit" value="Make Payment" />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Checkout