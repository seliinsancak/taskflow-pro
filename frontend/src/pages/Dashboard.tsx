import { useEffect, useState } from "react";
import { getUsers } from "../api/dashboard";
import { useAuth } from "../context/AuthContext";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const { token } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      if (!token) return;
      const data = await getUsers(token);
      setUsers(data);
    };
    fetchUsers();
  }, [token]);

  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} ({u.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
