import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function AuthCheck({ setIsLogin }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const path = location.pathname;

    // 1. Menu mate login status set karo
    setIsLogin(token ? true : false);

    // 2. Protected Pages Check
    const protectedPages = ['/dashboard', '/profile', '/change-password'];
    if (!token && protectedPages.includes(path)) {
      navigate('/login');
    }

    // 3. Login hoy to Login page par na java do
    if (token && path === '/login') {
      navigate('/dashboard');
    }
  }, [location, navigate, setIsLogin]);

  return null; // Aa component screen par kai render kartu nathi, fakt check kare chhe
}

export default AuthCheck;
