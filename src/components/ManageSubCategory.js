import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
function ManageSubCategory() {
    const [scatname, setScatname] = useState("");
    const [picfile, setpicfile] = useState(null);
    const [picname, setpicname] = useState("");
    const [cid, setcid] = useState("");
    const [scid, setscid] = useState("");
    const [editmode, seteditmode] = useState(false);
    const [catdata, setcatdata] = useState([]);
    const [scdata, setscdata] = useState([]);
    // GET ALL CATEGORIES
    async function fetchallcat() {
        try {
            const apiresp = await axios.get(
                "https://projbackend-1-yuvq.onrender.com/api/getallcat"
            );
            if (apiresp.data.success === 1) {
                setcatdata(apiresp.data.cdata);
            }
            else if (apiresp.data.success === 0) {
                toast.info("No categories found");
                setcatdata([]);
            }
            else {
                toast.error("Error occurred, try again");
            }
        }
        catch (error) {
            console.error(error);
        }
    }
    // GET SUBCATEGORIES OF SELECTED CATEGORY
    async function fetchSubCategory(categoryId) {
        if (categoryId === "") {
            setscdata([]);
            return;
        }
        try {
            const apiresp = await axios.get(
                `https://projbackend-1-yuvq.onrender.com/api/getsubcatbycat?catid=${categoryId}`
            );
            if (apiresp.data.success === 1) {
                setscdata(apiresp.data.scdata);
            }
            else if (apiresp.data.success === 0) {
                setscdata([]);
                toast.info("No subcategories found");
            }
            else {
                toast.error("Error occurred, try again");
            }
        }
        catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        fetchallcat();
    }, []);
    // WHEN CATEGORY IS SELECTED
    function handleCategoryChange(e) {
        const selectedCid = e.target.value;
        setcid(selectedCid);
        fetchSubCategory(selectedCid);
    }
    // ADD / UPDATE SUBCATEGORY
    async function handlesubmit(e) {
        e.preventDefault();
        const formData = new FormData();
        if (editmode === false) {
            // ADD
            formData.append("cid", cid);
            formData.append("scatname", scatname);
            if (picfile !== null) {
                formData.append("pic", picfile);
            }
            try {
                const apiresp = await axios.post(
                    "https://projbackend-1-yuvq.onrender.com/api/addsubcategory",
                    formData,{
                        withCredentials:true
                    }
                );
                if (apiresp.data.success === 1) {
                    toast.success("Subcategory added successfully");
                    fetchSubCategory(cid);
                    handleCancel();
                }
                else if (apiresp.data.success === 0) {
                    toast.info("Subcategory not added");
                }
                else {
                    toast.error("Error occurred, try again");
                }
            }
            catch (error) {
                console.error(error);
            }
        }
        else {
            // UPDATe
            formData.append("scid", scid);
            formData.append("cid", cid);
            formData.append("scatname", scatname);
            formData.append("oldpicname", picname);
            if (picfile !== null) {
                formData.append("pic", picfile);
            }
            try {
                const apiresp = await axios.put(
                    "https://projbackend-1-yuvq.onrender.com/api/updatesubcategory",
                    formData,{
                        withCredentials:true
                    }
                );
                if (apiresp.data.success=== 1) {
                    toast.success("Subcategory updated successfully");
                    fetchSubCategory(cid);
                    handleCancel();
                }
                else if (apiresp.data.success=== 0) {
                    toast.info("Subcategory not updated");
                }
                else {
                    toast.error("Error occurred, try again");
                }
            }
            catch (error) {
                console.error(error);
            }
        }
    }
    async function handleDelete(id,picname)
        {
            var choice=window.confirm("Are you sure to delete?")
            try 
            {
                if(choice===true)
                {
                    const apiresp = await axios.delete("https://projbackend-1-yuvq.onrender.com/api/deletesubcategory", {
                        data: { scid: id, picname: picname },
                        withCredentials: true
                    });
                    if(apiresp.data.success===1)
                    {
                        toast.success("Subcategory deleted successfully")
                        fetchSubCategory(cid);
                    }
                    else if(apiresp.data.success===0)
                    {
                        toast.info("Subcategory not deleted")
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
    async function handleDelete(id, picname) {
    const choice = window.confirm("Are you sure to delete?");

    if (!choice) return;

    try {
        const apiresp = await axios.delete(
            "https://projbackend-1-yuvq.onrender.com/api/deletesubcategory",
            {
                data: {
                    scid: id,
                    picname: picname
                },
                withCredentials: true
            }
        );

        if (apiresp.data.success === 1) {
            toast.success("Subcategory deleted successfully");
            fetchSubCategory(cid);
        } else {
            toast.info("Subcategory not deleted");
        }
    } catch (error) {
        console.error("Delete error:", error.response?.data || error);
        toast.error("Error occurred while deleting");
    }
}
    // UPDATE BUTTON
    function handleUpdate(data) {
        seteditmode(true);
        setscid(data._id);
        setcid(data.catid);
        setScatname(data.subcatname);
        setpicname(data.picname);
        setpicfile(null);
    }
    // CANCEL UPDATE
    function handleCancel() {
        seteditmode(false);
        setscid("");
        setcid("");
        setScatname("");
        setpicname("");
        setpicfile(null);
        document.querySelector("#subcatpic").value = "";
    }
    return (
        <>
            {/* BREADCRUMBS */}
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft"
                        data-wow-delay=".5s">
                        <li>
                            <Link to="/adminhome">
                                <span className="glyphicon glyphicon-home"
                                    aria-hidden="true">
                                </span>
                                Home
                            </Link>
                        </li>
                        <li className="active">
                            Manage Subcategory
                        </li>
                    </ol>
                </div>
            </div>
            {/* FORM */}
            <div className="login">
                <div className="container">
                    <h2>Manage Subcategory</h2>
                    <div className="login-form-grids animated wow slideInUp"
                        data-wow-delay=".5s">
                        <form  name="form1" onSubmit={handlesubmit}>
                            {/* CATEGORY */}
                            <select value={cid} onChange={handleCategoryChange} required>
                                <option value=""> Select Category</option>
                                {
                                    catdata.map((data) => (
                                        <option key={data._id} value={data._id}> {data.catname}</option>
                                    ))
                                }
                            </select>
                            <br />
                            <br />
                            {/* SUBCATEGORY NAME */}
                            <input type="text" value={scatname} placeholder="Subcategory Name" required
                                onChange={(e) =>
                                    setScatname(e.target.value)
                                }
                            /> <br /> <br />
                            {/* OLD IMAGE DURING UPDATE */}
                            {
                                editmode === true ?<><img  src={`uploads/${picname}`} height="100" alt=""/><br /><br />
                                    </>:null
                            }
                            {/* IMAGE */}
                            <input id="subcatpic" type="file" accept="image/*"
                                onChange={(e) =>setpicfile(e.target.files[0])
                                }
                            />
                            <br />
                            {/* SUBMIT */}
                            <input
                                type="submit" value={ editmode    ? "Update": "Submit" }
                            />
                            {/* CANCEL */}
                            {
                                editmode  ?
                                    <input type="button" value="Cancel" onClick={handleCancel}/> :null
                            }
                        </form>
                    </div>
                    <br />
                    {/* SUBCATEGORY TABLE */}
                    {
                        scdata.length > 0
                            ?
                            <> <h2>Added Subcategories</h2>
                                <br />
                                <table className="timetable_sub">
                                    <thead>
                                        <tr>
                                            <th>Sr No</th>
                                            <th>Picture</th>
                                            <th>Name</th>
                                            <th>Update</th>
                                            <th>Delete</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            scdata.map((data, i) => (
                                                <tr key={data._id}>
                                                    <td>
                                                        {i + 1}
                                                    </td>
                                                    <td>
                                                        <img
                                                            src={`${process.env.REACT_APP_API_URL}/uploads/${data.picname}`} height="100"
                                                            alt=""
                                                        />
                                                    </td>
                                                    <td>
                                                        {data.subcatname}
                                                    </td>
                                                    <td>
                                                        <button className="btn btn-primary" onClick={() => handleUpdate(data) }> Update</button>
                                                    </td>
                                                        <td><button className="btn btn-danger" onClick={()=>handleDelete(data._id,data.picname)}>Delete</button>
                                                    </td>
                                                  
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </>
                            :  null
                    }
                </div>
            </div>
        </>
    );
}
export default ManageSubCategory;