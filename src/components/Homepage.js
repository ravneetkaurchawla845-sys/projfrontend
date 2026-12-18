import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SimpleImageSlider from "react-simple-image-slider";
import { toast } from "react-toastify";
const images = [
  { url: "/images/11.jpg" },
  { url: "/images/22.jpg" },
  { url: "/images/44.jpg" },
];

function Homepage() {
    const [pdata, setpdata] = useState([])
    async function fetchfeaturedproducts()
    {
        try {
            const apiresp = await axios.get("https://projbackend-1-yuvq.onrender.com/api/getfeatprods")
            if (apiresp.data.success === 1) 
            {
                setpdata(apiresp.data.prodsdata || []);
            }
            else if (apiresp.data.success === 0) {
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

    useEffect(()=>
    {
        fetchfeaturedproducts();
    },[])

    return (
        <>
           <SimpleImageSlider width={'100%'} height={400} images={images}  showBullets={true}   showNavs={true} />
            <div className="login">
    <div className="container">
        <h2>Featured Products</h2>

        <div className="row g-4">
            {pdata.length > 0 ? (
            <div className="row g-3">
            {pdata.map((data) => (
        <div className="col-12 col-sm-6 col-md-4"
             key={data._id} >
        <div
          style={{border: "1px solid #ddd",height: "300px",padding: "15px",
            boxSizing: "border-box",display: "flex",flexDirection: "column",
            alignItems: "center",justifyContent: "center",overflow: "hidden",
          }}
        >
          <Link to={`/details?pid=${data._id}`}
            style={{width: "100%",height: "220px",display: "flex",
              flexDirection: "column",alignItems: "center",justifyContent: "center", textDecoration: "none",
            }}
          >
            <img  alt={data.prodname} src={`https://projbackend-1-yuvq.onrender.com/uploads/${data.picname}`}
              style={{ width: "100%", height: "180px", objectFit: "contain",
              }}
            />
            <p style={{ textAlign: "center",marginTop: "10px",marginBottom: "0",color: "#333",
              }}
            >
              {data.prodname}
            </p>
          </Link>
           </div>
          </div>
          ))}
          </div>
         ) : null}
        </div>
      </div>
     </div>
     </>
     )
    }
export default Homepage