import { useContext, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { dataContext } from "../App"

function AdminHome() {
    const {udata}=useContext(dataContext)
    const navigate = useNavigate();
    useEffect(()=>
    {
        if(udata===null || udata.usertype!=="admin")
        {
            navigate("/login");
        }
    },[])
    return (
        <>
        <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Admin Home</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <h2>Welcome Admin</h2>
                    <Link to="/managecategory">Manage Category</Link><br/>
                    <Link to="/manageproduct">Manage Product</Link><br/>
                    <Link to="/managesubcategory"> Manage SubCategory</Link><br/>
                    <Link to="/listofmembers">List of Users</Link><br/>
                    <Link to="/searchuser">Search User</Link><br/>
                    <Link to="/vieworders">View Orders</Link><br/>
                </div>
            </div>
        </>
    )
}
export default AdminHome