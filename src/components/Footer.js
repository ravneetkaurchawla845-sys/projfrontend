import { Link  } from "react-router-dom"
import { useEffect,useState } from "react"
import axios from "axios"
function Footer()
{
	const[categories,setcategories]=useState([]);
	useEffect(() => {
    axios.get("https://projbackend-1-yuvq.onrender.com/api/getallcat")
        .then((res) => {
            console.log("Category response:", res.data);

            if (res.data.success===1&&Array.isArray(res.data.cdata)) {
                setcategories(res.data.cdata);
            }
            else {
                setcategories([]);
            }
        })
        .catch((err) => {
            console.log("Category error:", err);
            setcategories([]);
        });
}, []);
    return(
        <>
            <div className="footer">
		<div className="container">
			<div className="w3_footer_grids">
				<div className="col-md-3 w3_footer_grid">
					<h3>Contact</h3>
					
					<ul className="address">
						<li><i className="glyphicon glyphicon-map-marker" aria-hidden="true"></i> 24,Model Town Extension<span>Ludhiana, Punjab</span></li>
						<li><i className="glyphicon glyphicon-envelope" aria-hidden="true"></i><a href="mailto:groshop@example.com">groshop@example.com</a></li>
						<li><i className="glyphicon glyphicon-earphone" aria-hidden="true"></i>+91 98737-46247</li>
					</ul>
				</div>
				<div className="col-md-3 w3_footer_grid">
					<h3>Information</h3>
					<ul className="info"> 
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/about">About Us</Link></li>
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/contactus">Contact Us</Link></li>
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/privacypolicy">Privacy Policy</Link></li>
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/termsandconditions">Terms & Conditions</Link></li>
					</ul>
				</div>
				<div className="col-md-3 w3_footer_grid">
					<h3>Category</h3>
					<ul className="info"> 
						{categories .map((category) => (
							<li key={category._id}>
								<i className="fa fa-arrow-right" aria-hidden="true"></i>
								<Link to={`/subcategory?cid=${category._id}`}>
									{category.catname}
								</Link>
							</li>
						))}
					</ul>
				</div>
				<div className="col-md-3 w3_footer_grid">
					<h3>Profile</h3>
					<ul className="info"> 
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/">Products</Link></li>
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/showcart">My Cart</Link></li>
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/login">Login</Link></li>
						<li><i className="fa fa-arrow-right" aria-hidden="true"></i><Link to="/register">Create Account</Link></li>
					</ul>
					
					
				</div>
				<div className="clearfix"> </div>
			</div>
		</div>
		
		<div className="footer-copy">
			
			<div className="container">
				<p>© 2026 Groshop. All rights reserved </p>
			</div>
		</div>
		
	</div>
        </>
    )
}
export default Footer