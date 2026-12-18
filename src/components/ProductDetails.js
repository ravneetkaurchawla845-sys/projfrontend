import axiosInstance from "../api/axios"
import { useContext, useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "react-toastify"
import { dataContext } from "../App"

function ProductDetails() {
    const [pdata, setpdata] = useState({})
    const [params] = useSearchParams()
    var prodid = params.get("pid")

    const [rcost, setrcost] = useState()
    const [qty, setqty] = useState()
    const [availstock, setavailstock] = useState([])

    const { udata } = useContext(dataContext)
    const navigate = useNavigate()

    async function fetchproddetails() {
        try {
            const apiresp = await axiosInstance.get(
                `https://projbackend-1-yuvq.onrender.com/api/getproddetailsbyid/${prodid}`
            )

            console.log("Product API Response:", apiresp.data)

            if (apiresp.data.success=== 1) {
                setpdata(apiresp.data.pdata)
            }
            else if (apiresp.data.success=== 0) {
                toast.info("No details found")
                setpdata({})
            }
            else {
                toast.error("Error Occured, try again")
            }
        }
        catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        fetchproddetails()
    }, [prodid])

    useEffect(() => {
        if (!pdata?.rate) return

        setrcost(
            pdata.rate - (pdata.rate * pdata.discount / 100)
        )

        setavailstock(
            Array.from(
                {
                    length: Math.min(pdata.stock || 0, 10)
                },
                (_, i) => i + 1
            )
        )
    }, [pdata])

    async function handleSubmit(e) {
        e.preventDefault()

        if (udata === null) {
            toast.warn("Please login to add product to cart")
            navigate("/login")
            return
        }

        if (!qty) {
            toast.warn("Please choose quantity")
            return
        }
        var tc = rcost * qty
        var apidata = {
            prodid,
            pname: pdata.prodname,
            rcost,
            qty,
            tc,
            picname: pdata.picname,
            uname: udata.username
        }

        try {
            const apiresp = await axiosInstance.post(
                `https://projbackend-1-yuvq.onrender.com/api/addtocart`,
                apidata
            )

            if (apiresp.data.success === 1) {
                toast.success("Product added to cart")
                navigate("/showcart")
            }
            else {
                toast.error("Problem while adding product to cart, try again")
            }
        }
        catch (error) {
            console.error(error)
        }
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li>
                            <a href="index.html">
                                <span
                                    className="glyphicon glyphicon-home"
                                    aria-hidden="true"
                                ></span>
                                Home
                            </a>
                        </li>

                        <li className="active">
                            Product Details
                        </li>
                    </ol>
                </div>
            </div>

            <div className="products">
                <div className="container">
                    <div className="agileinfo_single">

                        <div className="col-md-4 agileinfo_single_left">
                           
                            <img id="example" src={pdata?.picname ? `https://projbackend-1-yuvq.onrender.com/uploads/${pdata.picname}`: "/images/placeholder.png"} 
                              alt={pdata?.prodname || "Product"}
                              className="img-responsive"
                             height="150"
                             />
                        </div>

                        <div className="col-md-8 agileinfo_single_right">

                            <h2>{pdata?.prodname}</h2>

                            <div className="w3agile_description">
                                <h4>Description :</h4>
                                <p>{pdata?.description}</p>
                            </div>

                            <div className="snipcart-item block">

                                <div className="snipcart-thumb agileinfo_single_right_snipcart">
                                    <h4 className="m-sing">
                                        ₹{rcost}/-
                                        <span>
                                            ₹{pdata?.rate}/-
                                        </span>
                                    </h4>
                                </div>

                                {
                                    pdata?.stock > 0 ?

                                        <div className="snipcart-details agileinfo_single_right_details">

                                            <form
                                                name="form1"
                                                onSubmit={handleSubmit}
                                            >

                                                <fieldset>

                                                    <select
                                                        name="qty"
                                                        className="form-control"
                                                        value={qty || ""}
                                                        onChange={(e) =>
                                                            setqty(Number(e.target.value))
                                                        }
                                                    >
                                                       <option value="">
                                                            Choose Quantity
                                                        </option>
                                                        {
                                                            availstock.map((data, i) =>
                                                                <option
                                                                    key={i}
                                                                    value={data}
                                                                >
                                                                    {data}
                                                                </option>
                                                            )
                                                        }

                                                    </select>

                                                    <br />

                                                    <input
                                                        type="submit"
                                                        name="submit"
                                                        value="Add to cart"
                                                        className="button"
                                                    />

                                                </fieldset>

                                            </form>

                                        </div>

                                        :

                                        <h2>Out of Stock</h2>
                                }

                            </div>

                        </div>

                        <div className="clearfix"></div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductDetails