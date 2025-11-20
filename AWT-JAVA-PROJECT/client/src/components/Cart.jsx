// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useLogin } from './LoginContext';

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const { isLoggedIn } = useLogin();

//   useEffect(() => {
//     if (isLoggedIn) {
//       // Fetch cart data if logged in
//       fetchCartData();
//     }
//   }, [isLoggedIn]);

//   const fetchCartData = async () => {
//     try {
//       const response = await axios.get('http://localhost:3003/cart'); // Replace with actual API
//       setCartItems(response.data);
//     } catch (error) {
//       console.error('Error fetching cart data:', error);
//     }
//   };

//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {isLoggedIn ? (
//         cartItems.length > 0 ? (
//           <div>
//             {cartItems.map((item) => (
//               <div key={item.id}>
//                 <p>{item.name} - Quantity: {item.quantity}</p>
//                 <p>Price: {item.price}</p>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p>Your cart is empty!</p>
//         )
//       ) : (
//         <p>Please log in to view your cart.</p>
//       )}
//     </div>
//   );
// };

// export default Cart;

// ----------------------------------
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCartData();
  }, []);

  const fetchCartData = async () => {
    try {
      const response = await axios.get('http://localhost:3003/cart'); // Replace with your actual API endpoint
      setCartItems(response.data);
    } catch (error) {
      console.error('Error fetching cart data:', error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>Your Cart</h2>
      {cartItems.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {cartItems.map((item) => (
            <div 
              key={item._id} 
              style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                padding: '15px', 
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff'
              }}
            >
              <img 
                src={item.timage} 
                alt={item.tname} 
                style={{ 
                  width: '100%', 
                  height: '200px', 
                  objectFit: 'cover', 
                  borderRadius: '4px', 
                  marginBottom: '10px' 
                }}
              />
              <h3 style={{ color: '#555', marginBottom: '10px' }}>{item.tname}</h3>
              <p style={{ color: '#777', marginBottom: '8px' }}>Description: {item.tdescription}</p>
              <p style={{ color: '#777', marginBottom: '8px' }}>Size: {item.tsize}</p>
              <p style={{ color: '#777', marginBottom: '8px' }}>Category: {item.tcatagory}</p>
              <p style={{ color: '#333', fontWeight: 'bold', marginBottom: '8px' }}>Quantity: {item.tquantity}</p>
              <p style={{ color: '#333', fontWeight: 'bold', marginBottom: '8px' }}>Price per box: ${item.tpriceperbox}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: '#999', fontSize: '18px' }}>Your cart is empty!</p>
      )}
    </div>
  );
};

export default Cart;