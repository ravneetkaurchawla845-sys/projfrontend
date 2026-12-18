import React, { useEffect, useState } from "react";
import axios from "axios";

function ExternalMembers() {
    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                setUserdata(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <>
            <h2>List of Members</h2>
            <br />

            <table width="1000px">
                <tbody>
                    <tr>
                        <th>Sr No</th>
                        <th>Name</th>
                        <th>Address</th>
                        <th>Company Name</th>
                        <th>Phone</th>
                        <th>Username</th>
                        <th>Email</th>
                    </tr>

                    {userdata.map((udata) => (
                        <tr key={udata.id}>
                            <td>{udata.id}</td>
                            <td>{udata.name}</td>
                            <td>
                                {udata.address.street}, {udata.address.city}
                            </td>
                            <td>{udata.company.name}</td>
                            <td>{udata.phone}</td>
                            <td>{udata.username}</td>
                            <td>{udata.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default ExternalMembers;