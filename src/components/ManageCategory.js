import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
import axiosInstance from "../api/axios";

function ManageCategory() {
    const [cname,setcname] = useState()
    const [picfile,setpicfile] = useState(null)
    const [allcatdata,setallcatdata] = useState([])
    const [picname,setpicname] = useState()
    const [editmode,seteditmode] = useState(false)
    const [catid,setcatid] = useState()

    async function handlesubmit(e)
    {
        e.preventDefault()
        const formData = new FormData()
        if(editmode===false)
        {
            formData.append("catname",cname)
            if(picfile!==null)
            {
                formData.append("pic",picfile)
            }
            try 
            {
                const apiresp = await axiosInstance.post(`https://projbackend-1-yuvq.onrender.com/api/addcategory`, formData);
                if(apiresp.data.success===1)
                {
                    toast.success("Category added successfully")
                    fetchallcat();
                }
                else if(apiresp.data.success===0)
                {
                    toast.success("Category not added")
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
        else
        {
            //updation code
            formData.append("catname",cname)//either old name or new name
            if(picfile!==null)
            {
                formData.append("pic",picfile)
            }
            formData.append("oldpicname",picname)
            formData.append("cid",catid)
            try 
            {
                const apiresp = await axiosInstance.put(`https://projbackend-1-yuvq.onrender.com/api/updatecategory`, formData,
                 
                );
                if(apiresp.data.success===1)
                {
                    toast.success("Category updated successfully")
                    fetchallcat();
                    handleCancel();
                }
                else if(apiresp.data.success===0)
                {
                    toast.success("Category not updated")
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
    }

    async function fetchallcat()
    {
        try 
        {
            const apiresp = await axiosInstance.get("https://projbackend-1-yuvq.onrender.com/api/getallcat")
            if(apiresp.data.success===1)
            {
                setallcatdata(apiresp.data.cdata)
            }
            else if(apiresp.data.success===0)
            {
                toast.info("No categories found")
                setallcatdata([])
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
        fetchallcat();
    },[])

    async function handleDelete(id,picname)
    {
        var choice=window.confirm("Are you sure to delete?")
        try 
        {
            if(choice===true)
            {
                const apiresp = await axiosInstance.delete(`https://projbackend-1-yuvq.onrender.com/api/delcat/${id}/${picname}`)
                if(apiresp.data.success===1)
                {
                    toast.success("Category deleted successfully")
                    fetchallcat();
                }
                else if(apiresp.data.success===0)
                {
                    toast.info("Category not deleted")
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
    function handleUpdate(cdata)
    {
        seteditmode(true)
        setcname(cdata.catname)
        setpicname(cdata.picname)
        setcatid(cdata._id)
    }
    function handleCancel()
    {
        seteditmode(false)
        setcname("")
        setpicname("")
        setcatid("")
        setpicfile(null)
    }
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Manage Category</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <h2>Manage Category</h2>
                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handlesubmit}>
                            <input type="text" value={cname} placeholder="Category Name" required="" onChange={(e)=>setcname(e.target.value)} /><br/>
                            {
                                editmode===true?<><img src={`${process.env.REACT_APP_API_URL}/uploads/${picname}`} height='100'/><br/><br/></>:null
                            }
                        <input type="file" accept="image/*" required="" onChange={(e)=>setpicfile(e.target.files[0])} />

                            <input type="submit" value="Submit" />

                            {editmode?<input type="button" value="Cancel" onClick={handleCancel}/>:null}
                        </form>
                    </div><br/>
                {
                    allcatdata.length>0?
                    <>
                            <h2>Added Categories</h2><br/>
                            <table className="timetable_sub">
                            <tbody>
                                <tr>
                                    <th>Sr No</th>
                                    <th>Picture</th>
                                    <th>Name</th>
                                    <th>Update</th>
                                    <th>Delete</th>
                                </tr>
                                {
                                    allcatdata.map((data,i)=>
                                        <tr key={i}>
                                            <td>{i+1}</td>
                                            <td><img src={`${process.env.REACT_APP_API_URL}/uploads/${data.picname}`} height='100'/></td>
                                            <td>{data.catname}</td>
                                            <td><button className="btn btn-primary" onClick={()=>handleUpdate(data)}>Update</button></td>
                                            <td><button className="btn btn-danger" onClick={()=>handleDelete(data._id,data.picname)}>Delete</button></td>
                                        </tr>
                                    )
                                }
                            </tbody>
                            </table><br/>
                            {allcatdata.length} categories found
                    </>:null
                }
                </div>
            </div>
        </>
    )
}
export default ManageCategory