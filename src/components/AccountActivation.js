import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

function ActivateAccount() {
    const [searchParams] = useSearchParams();
    const [message, setMessage] = useState("Activating account...");
    useEffect(() => {
       const token = searchParams.get("acttoken");
        if (!token) {
            setMessage("Activation token is missing");
            return;
        }
        axios.get("https://projbackend-1-yuvq.onrender.com/api/activateaccount",
        {
        params: {
            acttoken: token
            }
       }
        )
        .then((res) => {
             console.log(res.data);
               if (res.data.success === 1) {
                setMessage("Account activated successfully.");
            } else {
                setMessage(res.data.msg || "Account activation failed.");
            }
        })
        .catch((error) => {
            console.log(error);
            setMessage("Unable to activate account.");
        });
    }, [searchParams]);
    return (
        <div>
            <h2>Account Activation</h2>
            <p>{message}</p>
        </div>
    );
}
export default ActivateAccount;