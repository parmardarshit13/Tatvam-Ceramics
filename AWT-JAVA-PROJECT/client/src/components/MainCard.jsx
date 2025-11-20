import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"; // <-- Import axios
import isLoggedIn from "./LoginContext"; // Make sure this is correctly implemented

const MainCard = (props) => {
  const { tilesMainData } = props;
  const [quantity, setQuantity] = useState(1);
  const [popupMessage, setPopupMessage] = useState(""); // State for popup message
  const navigate = useNavigate();  // Use useNavigate hook

  const handleIncreaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = async () => {
    try {
      const cartData = {
        tname: tilesMainData.tname,
        timage: tilesMainData.timage,
        tdescription: tilesMainData.tdescription,
        tquantityperbox: tilesMainData.tquantityperbox,
        tpriceperbox: tilesMainData.tpriceperbox,
        tsize: tilesMainData.tsize,
        tcatagory: tilesMainData.tcatagory,
        tquantity: quantity, // Pass the current quantity
      };

      // Make a POST request to the backend to add the product to the cart
      await axios.post("http://localhost:3003/cart", cartData);

      const message = `Added "${tilesMainData.tname}" to cart!`;
      console.log(message);
      setPopupMessage(message); // Set the popup message to display

      // Clear the message after 3 seconds
      setTimeout(() => {
        setPopupMessage(""); // Remove the popup message after 3 seconds
      }, 3000);
    } catch (error) {
      console.error("Error adding product to cart:", error);
      setPopupMessage("Error adding product to cart."); // Show error message if failed
    }
  };

  const cardContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center', // Center the cards horizontally
  };

  const cardStyle = {
    width: '300px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    margin: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    display: 'flex', // Ensure content is aligned vertically
    flexDirection: 'column', // Stack content vertically
  };

  const imageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderTopLeftRadius: '8px',
    borderTopRightRadius: '8px',
  };

  const contentStyle = {
    padding: '16px',
    textAlign: 'center',
    flex: '1', // Allow content to grow to fill available space
  };

  const buttonStyle = {
    backgroundColor: '#007BFF',
    color: '#fff',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '8px', // Add some space between buttons and other content
  };

  const quantityButtonStyle = {
    padding: '5px 10px',
    margin: '0 5px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    cursor: 'pointer',
    backgroundColor: '#f0f0f0',
    color: '#333',
  };

  const divSty = {
    textAlign: "center",
  };

  return (
    <>
      {isLoggedIn ? (
        <div style={cardContainerStyle}>
          <div style={cardStyle}>
            <img
              src={tilesMainData.timage}
              alt="Card"
              style={imageStyle}
            />
            <div style={contentStyle}>
              <h3>{tilesMainData.tname}</h3>
              <div style={divSty}>
                <label htmlFor="quantity">Quantity:</label>
                <div>
                  <button style={quantityButtonStyle} onClick={handleDecreaseQuantity}>-</button>
                  <span>{quantity}</span>
                  <button style={quantityButtonStyle} onClick={handleIncreaseQuantity}>+</button>
                </div>
              </div><br />
              <Link to={"../product/" + tilesMainData._id}>
                <button style={buttonStyle}>More Info</button>
              </Link>
              &emsp;
              <button style={buttonStyle} onClick={handleAddToCart}>Add to Cart</button>

              {popupMessage && <div style={{ marginTop: "10px", color: "green" }}>{popupMessage}</div>}
            </div>
          </div>
        </div>
      ) : (
        <div style={cardContainerStyle}>
          <div style={cardStyle}>
            <img
              src={tilesMainData.timage}
              alt="Card"
              style={imageStyle}
            />
            <div style={contentStyle}>
              <h3>{tilesMainData.tname}</h3>
              <Link to={"../product/" + tilesMainData._id}>
                <button style={buttonStyle}>More Info</button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MainCard;