import { useState, useEffect } from "react";
import axios from "axios";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setloading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect(()=>{
  //   fetch('https://jsonplaceholder.typicode.com/users')
  //   .then((response)=>{
  //     if (!response.ok){
  //       throw new Error('failed to fetch data')
  //     }
  //     return response.json()
  //   })
  //   .then((data)=>{
  //     setUsers(data);
  //     setloading(false)
  //   })
  //   .catch((err)=>{
  //     setError(err.message)
  //     setloading(false)

  //   })
  // },[])

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
        setloading(false);
      })
      .catch((err) => {
        setError(err.message);
        setloading(false);
      });
  }, []);

  if (loading) return <p>loading...</p>;
  if (error) return <p>error: {error}</p>;

  return (
    <div id="users">
      <h2>UserNames</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
