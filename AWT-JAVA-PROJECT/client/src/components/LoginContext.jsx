// import React, { createContext, useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';

// const LoginContext = createContext();

// export const useLogin = () => useContext(LoginContext);

// export const LoginProvider = ({ children }) => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [role, setRole] = useState('customer'); // default role is customer
//   const navigate = useNavigate();

//   const login = (userRole) => {
//     setIsLoggedIn(true);
//     setRole(userRole); // Set userType upon login
//     if (userRole === 'customer') {
//       navigate('/cart'); // Automatically navigate to the cart for customers
//     }
//   };

//   const logout = () => {
//     setIsLoggedIn(false);
//     setRole('customer'); // Reset role to customer upon logout
//     navigate('/');
//   };

//   return (
//     <LoginContext.Provider value={{ isLoggedIn, role, login, logout }}>
//       {children}
//     </LoginContext.Provider>
//   );
// };

// export default LoginContext;

// -----------------------------------

import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginContext = createContext();

export const useLogin = () => useContext(LoginContext);

export const LoginProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('customer'); //default role is customer 
  const navigate = useNavigate();

  const login = (userRole) => {
    setIsLoggedIn(true);
    setRole(userRole); // Set userRole upon login
    navigate('/');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole('customer'); // Reset role to customer upon logout
    navigate('/'); // Optionally navigate to the homepage or login page
  };

  return (
    <LoginContext.Provider value={{ isLoggedIn, role, login, logout }}>
      {children}
    </LoginContext.Provider>
  );
};

export default LoginContext;
