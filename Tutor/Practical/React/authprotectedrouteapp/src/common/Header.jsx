import React from 'react'
import { useNavigate } from 'react-router-dom'
import {useState, useEffect} from 'react'
import { Link,Navigate } from 'react-router-dom'

const Header = () => {
    const navigate = useNavigate();
    const handleLogout=()=>{
        localStorage.removeItem("isLoggedIn");
        navigate("/login",{replace:true});
    }
  return (
    <>
      <div className='d-flex justify-content-between'>
        <p>Header</p>
        <button onClick={handleLogout} className='border bg-secondary nav-link'>Logout</button>
      </div>
    </>
  )
}

export default Header
