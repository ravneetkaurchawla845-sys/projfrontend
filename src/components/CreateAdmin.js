import React, { useState } from "react";
import axios from "axios";

function CreateAdmin() {
  const [pname,setpname] = useState()
    const [phone,setphone] = useState()
    const [uname,setuname] = useState()
    const [pass,setpass] = useState()

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "https://projbackend-1-yuvq.onrender.com/api/createadmin",
                {
                    name: pname,
                    phone: phone,
                    username: uname,
                    pass: pass
                }
            );

            console.log(res.data);

            if (res.data.success === 1) {
                alert("Admin created successfully");
            } else {
                alert(res.data.msg || "Admin creation failed");
            }

        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div>
            <h2>Create Admin</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Name"
                    value={pname}
                    onChange={(e) => setpname(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setphone(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Username"
                    value={uname}
                    onChange={(e) => setuname(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={pass}
                    onChange={(e) => setpass(e.target.value)}
                />

                <button type="submit">
                    Create Admin
                </button>

            </form>
        </div>
    );
}
export default CreateAdmin;