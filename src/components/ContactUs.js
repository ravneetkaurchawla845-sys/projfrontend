import axios from "axios"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"
import ReCAPTCHA from "react-google-recaptcha"
function ContactUs() {
    const [name,setname] = useState()
    const [em,setem] = useState()
    const [ph,setph] = useState()
    const [msg,setmsg] = useState()
    const[loading,setloading] = useState(false)
    const[gtoken,setgtoken] = useState(null)
   

    async function handleSubmit(e)
    {
        e.preventDefault()
        if(gtoken!==null)
        {
        var apidata = {name,em,ph,message:msg,gtoken}
        try
        {
            setloading(true)
            const apiresp = await axios.post("https://projbackend-1-yuvq.onrender.com/api/contactus",apidata,{
                withCredentials:true
            })
            if(apiresp.data.success===1)
            {
                toast.success("Message sent successfully")
            }
            else if(apiresp.data.success===-4)
            {
                toast.info("Captcha verification failed, please try again")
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
        finally
        {
            setloading(false)
        }
    }
    else
    {
        toast.info("Captcha verification failed, please try again")
        
    }
}
function captChange(token)
{
    console.log("Captcha token:", token);
    setgtoken(token)
}
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Contact Us</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Contact Us</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handleSubmit}>
                            <input type="text" name="nm" placeholder="Name" required=" " onChange={(e)=>setname(e.target.value)} /><br/>
                            <input type="email" name="em" placeholder="Email Address" required=" " onChange={(e)=>setem(e.target.value)} /><br/>
                            <input type="number" name="ph" className="form-control" placeholder="Phone" required=" " onChange={(e)=>setph(e.target.value)} /><br/>
                            <textarea name="msg" className="form-control" onChange={(e)=>setmsg(e.target.value)} placeholder="Your Message"></textarea><br/>
                            <ReCAPTCHA  sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY} onChange={captChange} /><br/>
                            <input
                                type="submit"
                                value={loading ? "Sending..." : "Submit"}
                                disabled={loading}
                            />
                            <br />
                            <br />

                            {loading && (
                                <div id="loader">
                                    <img src="/images/loader.gif" alt="Sending your message..." width="60"  height="60" />
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ContactUs