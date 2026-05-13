import { useState, useEffect } from "react";
import { users } from "../data/users";

export function UserSearch() {
    const [usuarios, setUsuarios] = useState(users);
    const [input, setInput] = useState("");
    const [role, setRole] = useState("All");

    const filtrados = usuarios.filter(
        user => user.name.toLowerCase().includes(input.toLowerCase()) &&
            (role === "All" || user.role === role)
    )

    return (
        <div>
            <h1>User Search</h1>
            <input type="text" onChange={(e) => setInput(e.target.value)} />
            <select onChange={(e) => setRole(e.target.value)}>
                <option value="All">All</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Fullstack">Fullstack</option>
            </select>
            <ul>
                {filtrados.length > 0
                    ? filtrados.map(user => (
                        <li key={user.id}>
                            {user.name} ({user.role})
                        </li>
                    ))
                    : <p>No users found</p>
                }
            </ul>

        </div>
    );
}