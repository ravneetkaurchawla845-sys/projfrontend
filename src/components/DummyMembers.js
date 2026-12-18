import React, { useEffect, useState } from "react";
import axios from "axios";

function DummyMembers() {
    const [members, setMembers] = useState([]);

    useEffect(() => {
        axios
            .get("https://dummyjson.com/users")
            .then((response) => {
                setMembers(response.data.users);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <>
            <h2>List of Members</h2>

            <table width="1000px" border="1">
                <thead>
                    <tr>
                        <th>Sr No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Company</th>
                    </tr>
                </thead>

                <tbody>
                    {members.map((member) => (
                        <tr key={member.id}>
                            <td>{member.id}</td>
                            <td>
                                {member.firstName} {member.lastName}
                            </td>
                            <td>{member.email}</td>
                            <td>{member.username}</td>
                            <td>{member.phone}</td>
                            <td>
                                {member.address.address}, {member.address.city}
                            </td>
                            <td>{member.company.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default DummyMembers;