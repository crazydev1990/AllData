import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);       // ડેટા સ્ટોર કરવા માટે
  const [loading, setLoading] = useState(true); // લોડિંગ સ્ટેટસ માટે
  const [error, setError] = useState(null);     // એરર બતાવવા માટે

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:3000/');
        const result = await response.json();

        if (result.success) {
          setUsers(result.data); // બેકએન્ડના 'data' એરેને state માં સેટ કરો
        } else {
          setError(result.message || 'Data fetch failed');
        }
      } catch (err) {
        setError('Server sathe connect nathi thai shakyu: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // ખાલી એરે [] એટલે કમ્પોનન્ટ લોડ થાય ત્યારે માત્ર 1 જ વાર API કોલ થશે

  if (loading) return <h3>Loading users...</h3>;
  if (error) return <h3 style={{ color: 'red' }}>Error: {error}</h3>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Users List ({users.length})</h2>
      
      {users.length === 0 ? (
        <p>Koi user data malyo nathi.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>City</th>
              <th>Skills</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>{user.city}</td>
                <td>{user.skills ? user.skills.join(', ') : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserList;
