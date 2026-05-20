import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/CartPage.css";

function CartPage({ cart, removeFromCart, clearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [description, setDescription] = useState("");

  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  async function handleOrder() {
    if (name === "" || city === "" || address === "" || whatsapp === "") return;

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          city: city,
          address: address,
          whatsapp: whatsapp,
          description: description,
          items: cart.map((p) => ({
            productId: p.id,
            name: p.name,
            price: p.price,
            quantity: p.quantity,
            image: p.image,
          })),
          
          total: cart.reduce((sum, p) => sum + p.price * p.quantity, 0),
          status: "Pending",
        }),
      });

      if (response.ok) {
        clearCart();
        setOrderPlaced(true);
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  }

  if (orderPlaced) {
    return (
      <div className="cart-page">
        <div className="order-success">
          <h2>🎉 Order Placed Successfully!</h2>
          <p>
            Thank you {name}! Your order will be delivered to {city}.
          </p>
          <p>We will contact you on WhatsApp: {whatsapp}</p>
          <Link
            to="/"
            className="product-detail-btn"
            style={{
              textDecoration: "none",
              marginTop: "20px",
              display: "inline-block",
            }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="cart-page">
      <h2 className="category-page-title">My Cart 🛒</h2>

      {cart.length === 0 ? (
        <p className="empty-wishlist">Your cart is empty!</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((product) => (
              <div className="cart-item" key={product.id}>
                <img src={product.image} alt={product.name} />
                <div className="cart-item-info">
                  <h3>{product.name}</h3>
                  <p className="cart-item-category">{product.category}</p>
                  <p className="cart-item-price">
                    Rs. {product.price} x {product.quantity}
                  </p>
                  <p className="cart-item-total">
                    Total: Rs. {product.price * product.quantity}
                  </p>
                </div>
                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(product.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-right">
            <div className="cart-bill">
              <h3>Order Summary</h3>
              {cart.map((product) => (
                <div className="bill-row" key={product.id}>
                  <span>
                    {product.name} x {product.quantity}
                  </span>
                  <span>Rs. {product.price * product.quantity}</span>
                </div>
              ))}
              <div className="bill-total">
                <span>Total</span>
                <span>Rs. {total}</span>
              </div>
            </div>

            <div className="cart-form">
              <h3>Delivery Details</h3>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <input
                type="text"
                placeholder="Full Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <input
                type="text"
                placeholder="WhatsApp Number"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
              <textarea
                placeholder="Any special instructions? (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ resize: "none", height: "80px" }}
              />
              <button className="place-order-btn" onClick={handleOrder}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
