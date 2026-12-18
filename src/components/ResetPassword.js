import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function ResetPassword() {
    const [newpass, setnewpass] = useState("");
    const [cnewpass, setcnewpass] = useState("");
    const [flag, setflag] = useState(false);

    const [params] = useSearchParams();
    const token = params.get("token");

    async function checktoken() {
        try {
            const apiresp = await axios.post(
                `${process.env.REACT_APP_API_URL}/api/validatetoken`,
                {
                    token:token
                }
            );
            console.log("Validate Token Response: ", apiresp.data);
            if (apiresp.data.success === 1) {
                setflag(true);
            } else {
                setflag(false);
            }
        } catch (e) {
            console.error("Error occurred while validating token: ", e);
            toast.error("Error Occured " + e.message);
        }
    }

    useEffect(() => {
        checktoken();
    }, []);

    async function handlesubmit(e) {
        e.preventDefault();

        if (newpass === cnewpass) {
            try {
                const apidata = {
                    token: token,
                    newpass: newpass
                };

                const apiresp = await axios.put(
                    `${process.env.REACT_APP_API_URL}/api/resetpassword`,
                    apidata
                );

                if (apiresp.data.success === 1) {
                    toast.success("Password reset successfully");
                } else {
                    toast.error("Error while resetting password");
                }
            } catch (e) {
                toast.error("Error Occured " + e.message);
            }
        } else {
            toast.error("New password and confirm new password doesn't match");
        }
    }

    return (
        <>
            <div className="breadcrumb breadcrumbbg">
                <ol className="breadcrumb breadcrumb1 animated wow slideInLeft">
                    <li>
                        <Link
                            to="/homepage"
                            className="animated wow slideInLeft"
                            data-wow-delay=".5s"
                        >
                            Home
                        </Link>
                    </li>

                    <li className="active">Reset Password</li>
                </ol>
            </div>

            <div className="login">
                <div className="container">
                    {flag ? (
                        <>
                            <h2>Reset Password</h2>

                            <div
                                className="login-form-grids animated wow slideInUp"
                                data-wow-delay=".5s"
                            >
                                <form name="form1" onSubmit={handlesubmit}>
                                    <input
                                        type="password"
                                        name="pass"
                                        placeholder="New Password"
                                        required=""
                                        onChange={(e) =>
                                            setnewpass(e.target.value)
                                        }
                                    />

                                    <input
                                        type="password"
                                        name="cpass"
                                        placeholder="Confirm New Password"
                                        required=""
                                        onChange={(e) =>
                                            setcnewpass(e.target.value)
                                        }
                                    />

                                    <input
                                        type="submit"
                                        name="btn"
                                        value="Reset Password"
                                    />
                                </form>
                            </div>
                        </>
                    ) : (
                        <h2>Invalid or Expired Link</h2>
                    )}
                </div>
            </div>
        </>
    );
}

export default ResetPassword;