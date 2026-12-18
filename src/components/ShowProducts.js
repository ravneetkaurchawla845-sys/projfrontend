import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
function ShowProducts() {
    const [pdata, setpdata] = useState([])
    const cid=new URLSearchParams(window.location.search).get("id");
    async function fetchprodsbycat() {
        try {
            const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/getprodsbysubcat?cid=${cid}`)
            if (apiresp.data.success === 1) 
            {
                setpdata(apiresp.data.pdata)
            }
            else if (apiresp.data.success=== 0) {
                toast.info("No products found")
                setpdata([])
            }
            else {
                toast.error("Error Occured, try again")
            }
        }
        catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        fetchprodsbycat();
    }, [cid])
    return (
        <>
            <div className="login">
                <div className="container">
                    <h2>Products</h2>
                    {
                        pdata.length > 0 ?
                            pdata.map((data, i) =>
                                <div className="col-md-4 top_brand_left" key={i}>
                                    <div className="hover14 column">
                                        <div className="agile_top_brand_left_grid">
                                            <div className="agile_top_brand_left_grid1">
                                                <figure>
                                                    <div className="snipcart-item block" >
                                                        <div className="snipcart-thumb">
                                                            <Link to={`/details?pid=${data._id}`}>
                                                                <img alt="prodimg" height='150' src={`https://projbackend-1-yuvq.onrender.com/uploads/${data.picname}`}/>
                                                                <p>{data.prodname}</p>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </figure>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            ) : null
                    }
                </div>
            </div>
        </>
    )
}
export default ShowProducts