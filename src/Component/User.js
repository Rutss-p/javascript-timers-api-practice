
import { useState } from "react";

const Users = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const LoadUsers = () => {
        setTimeout(async () => {
            try {
                setLoading(true)
                const response = await fetch("https://dummyjson.com/users");
                const data = await response.json();
                setUsers(data.users)
                console.log("Users fetched successfully:", data);
            }
            catch (error) {
                console.log("Error fetching users:", error);
            }
            finally {
                setLoading(false);
                console.log("API request completed.");
            }
        }, 5000)
    }

    const LoadUsersData = () => {
        setInterval(async () => {

            try {
                const response = await fetch("https://dummyjson.com/users");
                const data = await response.json();
                setUsers(data.users)
                console.log("Print the data", data)

            }
            catch {
                console.log("Print the data", data)
            }
        }, 5000)
    }

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h2>User Dashboard</h2>

            <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                <button onClick={LoadUsers}>
                    Load Users (setTimeout)
                </button>

                <button onClick={LoadUsersData}>
                    Auto Refresh (setInterval)
                </button>
            </div>

            <p>
                <b>setTimeout:</b> Fetches users once after 5 seconds.
            </p>

            <p>
                <b>setInterval:</b> Fetches users repeatedly every 5 seconds.
            </p>

            {loading && <p>Loading users...</p>}

            {users.length > 0 && (
                <h3>Users List ({users.length})</h3>
            )}

            {users.map((user) => (
                <div
                    key={user.id}
                    style={{
                        border: "1px solid #ddd",
                        padding: "12px",
                        marginBottom: "10px",
                        borderRadius: "8px"
                    }}
                >
                    <h3>{user.firstName} {user.lastName}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
};

export default Users;
