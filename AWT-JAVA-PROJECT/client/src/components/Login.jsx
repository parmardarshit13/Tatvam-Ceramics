// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import { useLogin } from './LoginContext';

// function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const { login } = useLogin();

//   useEffect(() => {
//     AOS.init({ duration: 1000 });
//   }, []);

//   async function handleLogin(event) {
//     event.preventDefault();
//     try {
//       const role = password.includes('admin') ? 'admin' : 'customer';

//       if (role === 'admin') {
//         login('admin');
//         navigate("/admindisplay");
//       } else {
//         const response = await fetch('BACKEND_API_LINK', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({ email, password }),
//         });
//         const data = await response.json();
//         if (response.ok) {
//           if (data.role === 'customer') {
//             login('customer');
//             navigate('/');
//           } else {
//             setError('Invalid Role.');
//           }
//         } else {
//           setError(data.message);
//         }
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       setError('An error occurred.');
//     }
//   }

//   return (
//     <div className="login-container" data-aos="zoom-in">
//       <div className="login-card" style={{ width: '30%' }}>
//         <h2 className="login-header text-primary">Login</h2>
//         <form onSubmit={handleLogin}>
//           <div className="mb-3 text-start">
//             <label htmlFor="exampleInputEmail1" className="form-label">
//               <strong>Email Id</strong>
//             </label>
//             <input
//               type="email"
//               placeholder="Enter Email"
//               className="form-control login-input"
//               id="exampleInputEmail1"
//               value={email}
//               onChange={(event) => setEmail(event.target.value)}
//               required
//             />
//           </div>
//           <div className="mb-3 text-start">
//             <label htmlFor="exampleInputPassword1" className="form-label">
//               <strong>Password</strong>
//             </label>
//             <input
//               type="password"
//               placeholder="Enter Password"
//               className="form-control login-input"
//               id="exampleInputPassword1"
//               value={password}
//               onChange={(event) => setPassword(event.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-primary login-button">Login</button>
//         </form>
//         <p className="container my-2">Don't have an account? <Link to="/register" className="btn btn-secondary">Register</Link></p>
//         {error && <p className="login-error">{error}</p>}
//       </div>
//     </div>
//   );
// }

// export default Login;

// -----------------------------------

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLogin } from './LoginContext';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useLogin();

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    try {
      const role = password.includes('admin') ? 'admin' : 'customer';

      if (role === 'admin') {
        login('admin');
        navigate("/admindisplay");
      } else {
        const response = await fetch('BACKEND_API_LINK', { // Replace with actual API
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });
        const data = await response.json();
        if (response.ok) {
          if (data.role === 'customer') {
            login('customer');
            navigate('/cart'); // Redirect to Cart for customers
          } else {
            setError('Invalid Role.');
          }
        } else {
          setError(data.message);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred.');
    }
  }

  return (
    <div className="login-container" data-aos="zoom-in">
      <div className="login-card" style={{ width: '30%' }}>
        <h2 className="login-header text-primary">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3 text-start">
            <label htmlFor="exampleInputEmail1" className="form-label">
              <strong>Email Id</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              className="form-control login-input"
              id="exampleInputEmail1"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="exampleInputPassword1" className="form-label">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              className="form-control login-input"
              id="exampleInputPassword1"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary login-button">Login</button>
        </form>
        <p className="container my-2">Don't have an account? <Link to="/register" className="btn btn-secondary">Register</Link></p>
        {error && <p className="login-error">{error}</p>}
      </div>
    </div>
  );
}

export default Login;