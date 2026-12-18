import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";

function Cookie() {
    const [email, setEmail] = useState("");
    const [data, setData] = useState("");

    const cookies = new Cookies();

    // Save cookie
    function saveData() {
        if (!email) {
            toast.error("Please enter your email");
            return;
        }

        cookies.set("userdata", email, {
            path: "/",
            maxAge: 86400 * 7
        });

        toast.success("Cookie saved successfully");
    }

    // Read cookie
    function readData() {
        const cookieData = cookies.get("userdata");

        if (cookieData) {
            setData(cookieData);
        } else {
            toast.error("Cookie not available");
            setData("");
        }
    }

    // Delete cookie
    function delData() {
        cookies.remove("userdata", {
            path: "/"
        });

        setData("");
        toast.success("Cookie deleted successfully");
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol>
                        <li>
                            <Link to="/homepage">Home</Link>
                        </li>
                        <li className="active">Cookie</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    <h2>Cookie</h2>

                    <div className="login-form-grids">

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="submit"
                            value="Save"
                            onClick={saveData}
                        />

                        <input
                            type="submit"
                            value="Read"
                            onClick={readData}
                        />

                        <input
                            type="submit"
                            value="Delete"
                            onClick={delData}
                        />

                        <br />

                        <p>
                            Cookie Data: <strong>{data}</strong>
                        </p>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Cookie