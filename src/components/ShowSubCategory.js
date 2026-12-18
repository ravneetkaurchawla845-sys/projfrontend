import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useSearchParams } from "react-router-dom";
function ShowSubCategory() {
    const [subcategories, setSubcategories] = useState([]);
    const[searchParams]=useSearchParams();
    const cid=searchParams.get("cid");
    console.log("category id:",cid);
    const fetchSubCat = async () => {
        try {
            // Get the complete URL
            const currentUrl = window.location.href;
            console.log("CURRENT URL:", currentUrl);
            // Get query string
            const queryString = window.location.search;
            console.log("QUERY STRING:", queryString);
            // Get category ID
            const urlParams = new URLSearchParams(queryString);
            const catid = urlParams.get("cid");
            console.log("CATEGORY ID:", catid);
            // Check category ID
            if (!catid) {
                toast.error("Category ID not found");
                return;
            }
            // Call API
            const url =
                `https://projbackend-1-yuvq.onrender.com/api/getsubcatbycat?catid=${cid}`;
            console.log("API URL:", url);
            const resp = await axios.get(url);
            console.log("API RESPONSE:", resp.data);
            if (resp.data.success === 1) {
                setSubcategories(resp.data.scdata);
            }
            else if (resp.data.success=== 0) {
                setSubcategories([]);

                toast.info("No subcategories found");
            }
            else {
                toast.error("Error occurred, try again");
            }
        }
        catch (error) {
            console.log("ERROR:", error);
            toast.error("Error occurred, try again");
        }
    };
    useEffect(() => {
        fetchSubCat();
    }, [cid]);
    return (
        <div className="container">
            <div className="text-center mb-4">
                <h2>Sub Categories</h2>
            </div>
            <div className="row">
                {
                    subcategories.length > 0 ?
                    subcategories.map((data) => (
                        <div
                            className="col-md-4 mb-4"
                            key={data._id}
                        >
                            <div className="card">
                                <img
                                    src={`${process.env.REACT_APP_API_URL}/uploads/${data.picname}`}
                                    className="card-img-top"
                                    alt={data.subcatname}
                                    style={{
                                        height: "200px",
                                        objectFit: "cover"
                                    }}
                                />
                                <div className="card-body text-center">
                                    <h5 className="card-title">
                                        {data.subcatname}
                                    </h5>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => {   window.location.href =
                                                `/products?id=${data._id}`;
                                        }}
                                    >
                                        View Products
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                    :
                    <div className="col-12 text-center">
                        <p>No subcategories found.</p>
                    </div>
                }
            </div>
        </div>
    );
}
export default ShowSubCategory;