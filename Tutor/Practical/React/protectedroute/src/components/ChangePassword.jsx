import React, { useState } from 'react';

function ChangePassword() {
  const [newPass, setNewPass] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Password updated to: ' + newPass);
    setNewPass('');
  };

  return (
    <div>
      <h3>Change Password</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Enter New Password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Update Password</button>
      </form>
    </div>
  );
}

export default ChangePassword;
