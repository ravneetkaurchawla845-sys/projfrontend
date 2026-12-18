import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function ForgotPassword() {

    const [em, setEm] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!em.trim()) {
            toast.error("Please enter your email address");
            return;
        }

        try {
            const apiresp = await axios.get(
                `https://projbackend-1-yuvq.onrender.com/api/forgotpassword?uname=${encodeURIComponent(em.trim())}`
            );

            console.log("Forgot Password API Response:", apiresp.data);

            if (apiresp.data.success === 1) {
                toast.success("Link to reset password sent to your mail.");
            }
            else if (apiresp.data.success === 0) {
                toast.error("Invalid username/email");
            }
            else {
                toast.error("Error occurred, please try again.");
            }

        } catch (error) {
            console.error("Forgot Password Error:", error);

            if (error.response) {
                console.log("Server Response:", error.response.data);
                toast.error(
                    error.response.data.message || "Server error occurred."
                );
            }
            else {
                toast.error("Unable to connect to server.");
            }
        }
    };

    return (
        <>
            {/* Breadcrumb */}
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft">
                        <li>
                            <Link to="/homepage">
                                <span
                                    className="glyphicon glyphicon-home"
                                    aria-hidden="true"
                                ></span>
                                Home
                            </Link>
                        </li>

                        <li className="active">
                            Forgot Password
                        </li>
                    </ol>
                </div>
            </div>

            {/* Forgot Password Form */}
            <div className="login">
                <div className="container">

                    <h2>Forgot Password</h2>

                    <div className="login-form-grids animated wow slideInUp">
                        <form onSubmit={handleSubmit}>

                            <input
                                type="email"
                                placeholder="Email Address (Username)"
                                required
                                value={em}
                                onChange={(e) => setEm(e.target.value)}
                            />

                            <input
                                type="submit"
                                value="Submit"
                            />

                        </form>
                    </div>

                </div>
            </div>
        </>
    );
}
export default ForgotPassword