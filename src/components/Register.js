import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"

function Register() {
    const [pname,setpname] = useState()
    const [phone,setphone] = useState()
    const [uname,setuname] = useState()
    const [pass,setpass] = useState()
    const [cpass,setcpass] = useState()
    const [terms,setterms] = useState(false)

    async function handleRegister(e)
    {
        e.preventDefault()
        if(terms===true)
        {
            if(pass===cpass)
            {
                var apidata={name:pname,phone,uname,pass}
                console.log("APIData: ", apidata)
                try 
                {
                    const apiresp = await axios.post(`https://projbackend-1-yuvq.onrender.com/api/register`, apidata)
                    console.log("API Response:",apiresp.data)
                    if(apiresp.data.success===1)
                    {
                        toast.success("Signup Successfull")
                    }
                    else
                    {
                        toast.error("Problem while signing up, try again")
                    }
                } 
                catch (error) 
                {
                    console.error(error);
                }
            }
            else
            {
                toast.warn("Password and confirm password doesn't match")
            }
        }
        else
        {
            toast.warn("Please accept terms and conditions")
        }
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Register</li>
                    </ol>
                </div>
            </div>

           <div className="register">
		<div className="container">
			<h2>Register Here</h2>
			<div className="login-form-grids">
				<h5>profile information</h5>
				<form name="form1" method="post" onSubmit={handleRegister}>
					<input name="pname" type="text" placeholder="Name..." required=" " onChange={(e)=>setpname(e.target.value)}/>
					<input name="ph" type="text" placeholder="Phone..." minLength={10} maxLength={10} required=" " onChange={(e)=>setphone(e.target.value)}/>

				<h6>Login information</h6>
					<input type="email" name="em" placeholder="Email Address(Username)" required=" " onChange={(e)=>setuname(e.target.value)}/>
					<input type="password" name="pass" minLength={6} placeholder="Password" required=" " onChange={(e)=>setpass(e.target.value)}/>
					<input type="password" name="cpass" minLength={6} placeholder="Password Confirmation" required=" " onChange={(e)=>setcpass(e.target.value)}/>
					<div className="register-check-box">
						<div className="check">
							<label className="checkbox">
                                <input type="checkbox" name="termscbx" onChange={(e)=>setterms(e.target.checked)}/>
                                <i></i>I accept the terms and conditions</label>
						</div>
					</div>
					<input type="submit" name="btn" value="Register"/>
				</form>
			</div>
		</div>
	</div>
        </>
    )
}
export default Register