import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"

function ShowCategory() {

    const [allcatdata, setallcatdata] = useState([])
    async function fetchallcat() {
        try {
            const apiresp = await axios.get("https://projbackend-1-yuvq.onrender.com/api/getallcat")
            if (apiresp.data.success === 1) {
                setallcatdata(apiresp.data.cdata)
            }
            else if (apiresp.data.success === 0) {
                toast.info("No categories found")
                setallcatdata([])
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
        fetchallcat();
    }, [])

    return (
        <>
            <div className="login">
                <div className="container">
                    <h2>Categories</h2>
                    {
                        allcatdata.length > 0 ?
                            allcatdata.map((data, i) =>
                                <div className="col-md-4 top_brand_left" key={i}>
                                    <div className="hover14 column">
                                        <div className="agile_top_brand_left_grid">
                                            <div className="agile_top_brand_left_grid1">
                                                <figure>
                                                    <div className="snipcart-item block" >
                                                        <div className="snipcart-thumb">
                                                            <Link to={`/subcategory?cid=${data._id}`}>
                                                                <img alt="prodimg" height='150' src={`${process.env.REACT_APP_API_URL}/uploads/${data.picname}`}/>
                                                            <p>{data.catname}</p>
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
export default ShowCategory