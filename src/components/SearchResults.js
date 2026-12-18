import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { toast } from "react-toastify"

function SearchResults() {

    const [pdata, setpdata] = useState([])
    const [params] = useSearchParams()
    var squery=params.get("s")

    async function searchproducts() {
        try {
            const apiresp = await axios.get(`https://projbackend-1-yuvq.onrender.com/api/searchproducts?s=${encodeURIComponent(squery)}`)
            if (apiresp.data.success=== 1) 
            {
              setpdata(apiresp.data.pdata)
            }
           else if (apiresp.data.success === 0) {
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
       searchproducts();
    }, [squery])
    


   
    return (
        <>
            <div className="login">
                <div className="container">
                    
                    {
                        pdata.length > 0 ?
                        <>
                            <h2>Products</h2>
                            {
                                pdata.map((data, i) =>
                                    <div className="col-md-4 top_brand_left" key={i}>
                                        <div className="hover14 column">
                                            <div className="agile_top_brand_left_grid">
                                                <div className="agile_top_brand_left_grid1">
                                                    <figure>
                                                        <div className="snipcart-item block" >
                                                            <div className="snipcart-thumb">
                                                                <Link to={`/details?pid=${data._id}`}>
                                                                    <img alt="prodimg" height='150' src={`${process.env.REACT_APP_API_URL}/uploads/${data.picname}`}/>
                                                                    <p>{data.prodname}</p>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </figure>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                ) 
                            }</>: <h2>No Products found</h2>



                    }
                </div>
            </div>
        </>
    )

}
export default SearchResults