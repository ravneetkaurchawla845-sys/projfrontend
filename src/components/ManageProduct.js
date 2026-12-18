import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
function ManageProduct() {
    const [catid,setcatid] = useState()
    const [subcatid,setsubcatid]=useState()
    const [subcatdata,setsubcatdata]=useState()
    const [pname,setpname] = useState()
    const [rate,setrate] = useState()
    const [dis,setdis] = useState()
    const [description,setdescription] = useState()
    const [stock,setstock] = useState()
    const [picfile,setpicfile] = useState(null)
    const [allcatdata,setallcatdata] = useState([])
    const [editmode,seteditmode] = useState(false)
    const [allpdata,setallpdata] = useState([])
    const [picname,setpicname] = useState()
    const [featured,setfeatured] = useState("No")
    const [pid,setpid] = useState()
    async function handlesubmit(e)
    {
        e.preventDefault()
        const formData = new FormData()
        formData.append("cid",catid)
        formData.append("subcatid",subcatid)
        formData.append("pname",pname)
        formData.append("rate",rate)
        formData.append("discount",dis)
        formData.append("description",description)
        formData.append("stock",stock)
        formData.append("featured",featured)
        if(editmode===true)
        {
            formData.append("oldpicname",picname)
        }
        if(picfile!==null)
        {
            formData.append("pic",picfile)
        }
        try 
        {
            let apiresp
            if(editmode===true)
            {
                apiresp = await axios.put(`https://projbackend-1-yuvq.onrender.com/api/updateproduct/${pid}`, formData,{
                    withCredentials:true
                })
            }
            else
            {
                apiresp = await axios.post(`https://projbackend-1-yuvq.onrender.com/api/addproduct`, formData,{
                    withCredentials:true
                })
            }
            if (apiresp.data.success === 1)
            {
              toast.success(editmode ? "Product updated successfully" : "Product added successfully");
              await fetchallprodbysubcat(subcatid); 
              }
           else if (apiresp.data.success === 0)
            {     
             toast.error(editmode ? "Product not updated" : "Product not added");
            }
            else
            {
                toast.error("Error Occured, try again")
            }
        } 
        catch (error)
        {
              console.error(error);
             toast.error("Something went wrong. Please try again.");
        }
    }
    async function fetchallcat()
    {
        try 
        {
            const apiresp = await axios.get("https://projbackend-1-yuvq.onrender.com/api/getallcat")
            if(apiresp.data.success===1)
            {
                setallcatdata(apiresp.data.cdata||[])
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
            toast.error("Something went wrong. Please try again.");
        }
    }
    useEffect(()=>
    {
        fetchallcat();
    },[])
    async function fetchsubcat(catid)
{
    if(catid==="")
    {
        setsubcatdata([])
        return
    }

    try
    {
        const apiresp = await axios.get(
            `https://projbackend-1-yuvq.onrender.com/api/getsubcatbycat?catid=${catid}`
        )

        if(apiresp.data.success===1)
        {
            setsubcatdata(apiresp.data.scdata ||[])
        }
        else if(apiresp.data.success===0)
        {
            setsubcatdata([])
            toast.info("No subcategories found")
        }
        else
        {
            toast.error("Error Occured, try again")
        }
    }
    catch(error)
    {
        console.error(error)
    }
}
async function fetchallprodbysubcat(subcatid)
{
    if(!subcatid)
    {
        setallpdata([])
        return
    }
    try{
        const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/getprodsbysubcat?cid=${subcatid}`)
        if(apiresp.data.success===1)
        {
            setallpdata(apiresp.data.pdata || [])
        }
        else
        {
            setallpdata([])
            toast.info("No products found")
        }
    }
    catch(error)
    {
        console.error(error)
    }
}
    async function handleDelete(id)
    {
        var choice=window.confirm("Are you sure to delete?")
        try 
        {
            if(choice===true)
            {
                const apiresp = await axios.delete(`https://projbackend-1-yuvq.onrender.com/api/delprod/${id}`,{
                    withCredentials:true
                })
                console.log(apiresp.data)
                
                if(apiresp.data.success===1)
                {
                    toast.success("Product deleted successfully")
                    fetchallprodbysubcat(subcatid);
                }
                else if(apiresp.data.success===0)
                {
                    toast.info("Product not deleted")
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
            toast.error("Some error occured, try again")
        }
    }
    async function handleUpdate(cdata)
    {
        seteditmode(true)
        setpid(cdata._id)
        setcatid(cdata.catid)
        setsubcatid(cdata.subcatid)
        setdis(cdata.discount)
        setdescription(cdata.description)
        setrate(cdata.rate)
        setstock(cdata.stock)
        setfeatured(cdata.featured === "Yes" || cdata.featured === true ? "Yes" : "No")
        setpname(cdata.prodname)
        setpicname(cdata.picname)
        setpicfile(null)
        await fetchsubcat(cdata.catid)
    }
    function handleCancel()
    {
        seteditmode(false)
        setpid("")
        setpname("")
        setdis("")
        setdescription("")
        setrate("")
        setstock("")
        setfeatured("No")
        setpicname("")
        setcatid("")
        setpicfile(null)
        setsubcatid("")
        setallpdata([])
        setsubcatdata([])
    }
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Manage Product</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Manage Product</h2>

                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                <form name="form1" onSubmit={handlesubmit}>
                    <select name="cat" className="form-control" value={catid || ""} required
               onChange={(e)=>{
              setcatid(e.target.value)
              setsubcatid("")
              setsubcatdata([])
              setallpdata([])
              fetchsubcat(e.target.value)
            }}
          >
     <option value="">Choose Category</option>
    {
        allcatdata && allcatdata.length > 0 ?
        allcatdata.map((data,i)=>
            <option key={data._id} value={data._id}>
                {data.catname}
            </option>
        ) : null
    }
        </select>  <br/>
<select
    name="subcat"
    className="form-control"
    value={subcatid || ""}
    onChange={(e)=>{setsubcatid(e.target.value);
         fetchallprodbysubcat(e.target.value);}}
    required
>
    <option value="">Choose Subcategory</option>
    {
       subcatdata && subcatdata.length > 0
        ?
        subcatdata.map((data,i)=>
            <option key={data._id} value={data._id}>
                {data.subcatname}
            </option>
        )
        :
        null
    }

</select>
<select 
    name="featured"
    className="form-control"
    value={featured || "No"}
    onChange={(e)=>setfeatured(e.target.value)}
>
    <option value="No">Normal</option>
    <option value="Yes">Featured</option>
</select>
<br/>
                    <input type="text" name="pname" placeholder="Product Name" value={pname||""} required="" onChange={(e)=>setpname(e.target.value)} />
                    <input type="text" name="rate" placeholder="Rate" value={rate||""} required="" onChange={(e)=>setrate(e.target.value)} /><br/>
                   <input  type="text" name="dis"  placeholder="Discount(in percentage) without any symbol" value={dis || ""}  required  onChange={(e) => setdis(e.target.value)}/>
                    <textarea className="form-control" name="descrip" placeholder="Description" value={description||""} required="" onChange={(e)=>setdescription(e.target.value)} /><br/>
                    <input type="text" name="stock" placeholder="Stock" value={stock||""} required="" onChange={(e)=>setstock(e.target.value)} /><br/>
                    <input type="file" name="pic" accept="image/*" required={!editmode} onChange={(e) => setpicfile(e.target.files[0] || null)}/>
                    <input type="submit" name="btn" value="Submit" />
                    {editmode?<input type="button" value="Cancel" onClick={handleCancel}/>:null}
                </form>
                    </div><br/>
                    {
                        allpdata.length>0?
                        <>
                            <h2>Added Products</h2><br/>
                            <table className="timetable_sub">
                            <tbody>
                                <tr>
                                    <th>Sr No</th>
                                    <th>Picture</th>
                                    <th>Name</th>
                                    <th>Rate</th>
                                    <th>Description</th>
                                    <th>Featured</th>
                                    <th>Stock</th>
                                    <th>Discount</th>
                                    <th>Update</th>
                                    <th>Delete</th>
                                </tr>
                                {
                                    allpdata.map((data,i)=>
                                        <tr key={i}>
                                            <td>{i+1}</td>
                                            <td><img src={`${process.env.REACT_APP_API_URL}/uploads/${data.picname}`} height='100'/></td>
                                            <td>{data.prodname}</td>
                                            <td>{data.rate}</td>
                                            <td>{data.description}</td>
                                            <td>{data.featured === "Yes" || data.featured === true ? "Yes" : "No"}</td>
                                            <td>{data.stock}</td>
                                            <td>{data.discount}</td>
                                            <td><button className="btn btn-primary" onClick={()=>handleUpdate(data)}>Update</button></td>
                                            <td><button className="btn btn-danger" onClick={()=>handleDelete(data._id,data.picname)}>Delete</button></td>
                                        </tr>
                                    )
                                }
                            </tbody>
                            </table><br/>
                            {allpdata.length} products found
                        </>:null
                    }
                </div>
            </div>
        </>
    )
}
export default ManageProduct