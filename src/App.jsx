import Cards from "./Cards";
import coffeeImg from "./assets/coffee.jpg";
import teaImg from "./assets/Tea.jpg";
import chocolateImg from "./assets/chocolate.jpg";
import redWineImg from "./assets/red-wine.jpg";
import whiteWineImg from "./assets/white-wine.jpg";
import roseWineImg from "./assets/rose-wine.jpg";
import champagneImg from "./assets/champagne.png";
import cocktailImg from "./assets/cocktail.jpg";
import mohitoImg from "./assets/mohito.jpg";
import whiskeyImg from "./assets/whiskey.jpg";
import vodkaImg from "./assets/vodka.jpg";
import beerImg from "./assets/Beer.png";
import sodaDrinkImg from "./assets/soda-drink.png";
import fruitJuiceImg from "./assets/fruit-juice.jpg";
import milkshakeImg from "./assets/milkshake.jpg";
import { useState } from "react";
import "./App.css";
import Alert from "@mui/material/Alert";
import Fade from "@mui/material/Fade";

function CartModal({
  cart,
  total,
  payment,
  onProceed,
  onClose,
  onPaymentChange,
  onRemoveFromCart,
}) {
  return (
    <div className="modal-overlay">
      <div className="cart_modal">
        <div className="close-modal-button">
          <svg
            onClick={onClose}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-x-icon lucide-x">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </div>
        <h2>Your cart:</h2>
        <hr />

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <p>
              {item.quantity} × {item.name} ={" "}
            </p>
            <p>{(item.quantity * parseFloat(item.price)).toFixed(2)} €</p>
            <button
              className="remove-btn"
              onClick={() => onRemoveFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))}

        <h3>Total: {total.toFixed(2)} €</h3>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <select value={payment} onChange={onPaymentChange}>
              <option value="">Select an option</option>
              <option value="Visa">Visa</option>
              <option value="MasterCard">MasterCard</option>
              <option value="Cash">Cash</option>
            </select>
            <p>Payment: {payment}</p>
            <button className="success-btn" onClick={onProceed}>
              Proceed
            </button>
            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  const [isOver18, setIsOver18] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [cart, setCart] = useState([]);
  const [payment, setPayment] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentError, setPaymentError] = useState(false);

  const drinks = [
    { id: 1, name: "Tea", image: teaImg, price: 3.0 },
    { id: 2, name: "Hot Chocolate", image: chocolateImg, price: 4.0 },
    { id: 3, name: "Soda Drink", image: sodaDrinkImg, price: 2.5 },
    { id: 4, name: "Fruit Juice", image: fruitJuiceImg, price: 3.0 },
    { id: 5, name: "Milk Shake", image: milkshakeImg, price: 5.0 },
    { id: 6, name: "Coffee", image: coffeeImg, price: 4.5 },
    { id: 7, name: "Red Wine", image: redWineImg, price: 6.0 },
    { id: 8, name: "White Wine", image: whiteWineImg, price: 6.0 },
    { id: 9, name: "Rose Wine", image: roseWineImg, price: 6.0 },
    { id: 10, name: "Champagne", image: champagneImg, price: 7.0 },
    { id: 11, name: "Cocktail", image: cocktailImg, price: 8.0 },
    { id: 12, name: "Mohito", image: mohitoImg, price: 8.0 },
    { id: 13, name: "Whiskey", image: whiskeyImg, price: 8.0 },
    { id: 14, name: "Vodka", image: vodkaImg, price: 8.0 },
    { id: 15, name: "Beer", image: beerImg, price: 8.0 },
  ];

  const under18 = drinks.filter((d) => d.id <= 5);
  const over18 = drinks;

  const handleAddToCart = (item, quantity) => {
    setCart((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + quantity,
              }
            : cartItem,
        );
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const handleRemoveFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  const handlePaymentChange = (e) => {
    setPayment(e.target.value);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * parseFloat(item.price.toFixed(2)),
    0,
  );

  const proceedWithOrder = () => {
    if (!payment) {
      setPaymentError(true);

      setTimeout(() => {
        setPaymentError(false);
      }, 3000);
      return;
    }

    setOrderPlaced(true);

    setTimeout(() => {
      setOrderPlaced(false);
    }, 3000);
    setCart([]);
    setPayment("");
    setShowCartModal(false);
  };

  return (
    <>
      <div className="header">
        <div className="header-right">
          <button className="cart-btn" onClick={() => setShowCartModal(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-shopping-cart-icon lucide-shopping-cart">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
          </button>
        </div>
        <h1 className="header-center">Menu</h1>
      </div>
      <div className="age-check">
        <p>Are you over 18?</p>
        <input
          type="radio"
          id="yes"
          name="ageCheck"
          value="Yes"
          checked={isOver18 ? "checked" : ""}
          onChange={() => setIsOver18(true)}
        />
        <label htmlFor="yes">Yes</label>
        <br />
        <input
          type="radio"
          id="no"
          name="ageCheck"
          value="No"
          checked={isOver18 ? "" : "checked"}
          onChange={() => setIsOver18(false)}
        />
        <label htmlFor="no">No</label>
        <br />
      </div>
      {(isOver18 ? over18 : under18).map((drink) => (
        <Cards key={drink.id} item={drink} onAddToCart={handleAddToCart} />
      ))}
      {showCartModal && (
        <CartModal
          cart={cart}
          total={total}
          payment={payment}
          onProceed={proceedWithOrder}
          onClose={() => setShowCartModal(false)}
          onPaymentChange={handlePaymentChange}
          onRemoveFromCart={handleRemoveFromCart}
        />
      )}

      <Fade in={paymentError} timeout={500}>
        <Alert className="error-alert" severity="error">
          Please choose a payment method!!!
        </Alert>
      </Fade>

      <Fade in={orderPlaced} timeout={500}>
        <Alert className="alert-class" severity="success">
          Your order has been placed successfully!
        </Alert>
      </Fade>
    </>
  );
}

export default App;
