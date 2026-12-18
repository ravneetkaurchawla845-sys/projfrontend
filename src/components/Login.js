import axios from "axios"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"
import ChangePassword from "./ChangePassword"
import ReCAPTCHA from "react-google-recaptcha"
function Login() {
    const [uname,setuname] = useState()
    const [pass,setpass] = useState()
    const navigate = useNavigate();
    const {setudata}=useContext(dataContext)
    const[loading,setloading] = useState(false)
    const[gtoken,setgtoken] = useState(null)
    async function handleSubmit(e)
    {
        e.preventDefault()
        setloading(true)
        if(gtoken!==null)
        {
            var apidata = {uname,pass,gtoken}
        try 
        {
            const apiresp = await axios.post("https://projbackend-1-yuvq.onrender.com/api/login", {
                uname:uname,
                pass:pass,
                gtoken:gtoken
            },
            
                {
                    withCredentials:true
                }
            );
            if(apiresp.data.success===1)
            {
                const user=apiresp.data.userdata;
                console.log("User Data:",user);
                setudata(user)
                sessionStorage.setItem("userdata",JSON.stringify(apiresp.data.userdata))

                if(apiresp.data.userdata.usertype==="admin")
                {
                    navigate("/adminhome")
                }
                else
                {
                    navigate("/homepage")
                }
            }
            else if(apiresp.data.success===0)
            {
                toast.error("Incorrect Password")
            }
            else if(apiresp.data.success===-2)
            {
                toast.error("Incorrect Username")
            }
            else if(apiresp.data.success===-4)
            {
                toast.error("Captcha verification failed, please try again")
            }
            else if(apiresp.data.success===-3)
            {
                toast.error("your account is not activated")
                toast.info(<span>If you have not received activation mail yet,then{" "}<Link to="/resend-activation">click here to request again</Link></span>)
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
                        <li className="active">Login Page</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Login Form</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handleSubmit}>
                            <input type="email" name="em" placeholder="Email Address" required=" " onChange={(e)=>setuname(e.target.value)} />
                            <input type="password" name="pass" placeholder="Password" required=" " onChange={(e)=>setpass(e.target.value)} />
                            <Link to="/forgotpassword">Forgot Password?</Link>
                            <ReCAPTCHA
                                sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                                onChange={captChange}
                            /><br/>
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
export default Login