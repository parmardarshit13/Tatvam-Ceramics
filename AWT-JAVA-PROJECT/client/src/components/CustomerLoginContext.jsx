// import React, { createContext, useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';

// const CustomerLoginContext = createContext();

// export const useCustomerLogin = () => useContext(CustomerLoginContext);

// export const CustomerLoginProvider = ({ children }) => {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);
//     const navigate = useNavigate();

//     const customerLogin = () => setIsLoggedIn(true);
//     const logout = () => {
//         setIsLoggedIn(false);
//         navigate('/');
//     };

//     return (
//         <CustomerLoginContext.Provider value={{ isLoggedIn, customerLogin, logout }}>
//             {children}
//         </CustomerLoginContext.Provider>
//     );
// };

// ---------------------------

import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerLoginContext = createContext();

export const useCustomerLogin = () => useContext(CustomerLoginContext);

export const CustomerLoginProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState('customer'); // Default role as 'customer'
    const navigate = useNavigate();

    // Check localStorage or sessionStorage for persisted login state
    useEffect(() => {
        const storedLoginState = localStorage.getItem('isLoggedIn');
        const storedRole = localStorage.getItem('role');
        if (storedLoginState && storedRole) {
            setIsLoggedIn(true);
            setRole(storedRole);
        }
    }, []);

    const customerLogin = (userRole = 'customer') => {
        setIsLoggedIn(true);
        setRole(userRole); // Set the role if it's provided
        localStorage.setItem('isLoggedIn', true);
        localStorage.setItem('role', userRole); // Save the role to localStorage
        navigate('/');
    };

    const logout = () => {
        setIsLoggedIn(false);
        setRole('customer'); // Reset role to customer upon logout
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('role');
        navigate('/'); // Redirect to home or login page
    };

    return (
        <CustomerLoginContext.Provider value={{ isLoggedIn, role, customerLogin, logout }}>
            {children}
        </CustomerLoginContext.Provider>
    );
};
