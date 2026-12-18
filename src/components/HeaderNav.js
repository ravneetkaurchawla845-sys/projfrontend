import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { dataContext } from "../App"
import axios from "axios"
import{toast}from "react-toastify";
function HeaderNav()
{
	const navigate = useNavigate()
	const [sterm,setsterm] = useState()
	const {udata,setudata}=useContext(dataContext)//{name:"varun",phone:"98764",username:"varun@gmail.com",password:"123",usertype:"user"}
	console.log("api url=",process.env.REACT_APP_API_URL);
	async function handlelogout()
	{
		try{
			const response=await axios.post(`${process.env.REACT_APP_API_URL}/api/logout`,
				{},{
				withCredentials:true
			});
			if(response.data.success===1)
			{
				toast.success("logout successfull");

				//setudata(null);
				//sessionStorage.clear();
				//setTimeout(()=>{
				//	navigate("/homepage");
				//},1000);
			}
		}
		catch(error)
		{
			console.log("Logout error:",error);
			toast.error("Logout failed");
		}
		finally{
		sessionStorage.removeItem("userdata");
		setudata(null);
		navigate("/homepage");
	}
	};
    return(
        <>
            <div className="agileits_header">
		<div className="container">
			<div className="w3l_offers">
				<p>Welcome &nbsp;
					{
						udata==null?"Guest":<>{udata.name}</>
					}
				</p>
			</div>
			<div className="agile-login">
				<ul>
					{
						udata===null?
						<>
							<li><Link to="/register"> Create Account </Link></li>
							<li><Link to="/login">Login</Link></li>
							<li><Link to="/contactus">Contact Us</Link></li>		
						</>:
						<>
							<li><Link to="/orderhistory"> Order History </Link></li>
							<li><Link to="/changepassword"> Change Password </Link></li>
							{udata?.usertype==="admin" && (
						    <li><Link to="/adminhome">Admin Home</Link></li>
							)}
							<li><button className="btn btn-primary" onClick={handlelogout}>Logout</button></li>
						</>
					}
								
				</ul>
			</div>
			<div className="product_list_header">
				{ 
					udata!==null?
					<button className="w3view-cart" type="submit" name="submit" value="" onClick={()=>navigate("/showcart")}>
						<i className="fa fa-cart-arrow-down" aria-hidden="true"></i>
					</button>:null
				}

			</div>
			<div className="clearfix"> </div>
		</div>
	</div>

	<div className="logo_products">
		<div className="container">
		<div className="w3ls_logo_products_left1">
				<ul className="phone_email">
					<li><i className="fa fa-phone" aria-hidden="true"></i>Order online or call us : 9807-643504</li>
					
				</ul>
			</div>
			<div className="w3ls_logo_products_left">
				<h1><Link to="/homepage">GroShop</Link></h1>
			</div>
		<div className="w3l_search">
			<form name="form1">
				<input type="search" name="Search" placeholder="Search for a Product..." required="" onChange={(e)=>setsterm(e.target.value)}/>
				<button type="button" className="btn btn-default search" aria-label="Left Align" onClick={()=>navigate(`/searchresults?s=${sterm}`)}>
					<i className="fa fa-search" aria-hidden="true"> </i>
				</button>
				<div className="clearfix"></div>
			</form>
		</div>
			
			<div className="clearfix"> </div>
		</div>
	</div>

	<div className="navigation-agileits">
		<div className="container">
			<nav className="navbar navbar-default">
							<div className="navbar-header nav_2">
								<button type="button" className="navbar-toggle collapsed navbar-toggle1" data-toggle="collapse" data-target="#bs-megadropdown-tabs">
									<span className="sr-only">Toggle navigation</span>
									<span className="icon-bar"></span>
									<span className="icon-bar"></span>
									<span className="icon-bar"></span>
								</button>
							</div> 
							<div className="collapse navbar-collapse" id="bs-megadropdown-tabs">
								<ul className="nav navbar-nav">
									<li><Link to="/homepage">Home</Link></li>
									<li><Link to="/categories">Products</Link></li>
									<li><Link to="/contactus">Contactus</Link></li>
								</ul>
							</div>
							</nav>
			</div>
		</div>
        </>
    )
}
export default HeaderNav