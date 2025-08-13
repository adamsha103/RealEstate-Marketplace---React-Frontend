import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

export default function Checkout() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const total = cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);

  const submit = (e) => {
    e.preventDefault();
    const order = {
      id: 'ORD' + Date.now(),
      items: cart,
      total,
      customer: form,
      createdAt: Date.now(),
    };
    localStorage.setItem('lastOrder', JSON.stringify(order));
    localStorage.setItem('cart', '[]');
    navigate('/order-success');
  };

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Checkout</h2>
      <div className="checkout-grid">
        
        {/* Checkout Form */}
        <form className="checkout-form" onSubmit={submit}>
          <h3>Billing Details</h3>
          <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          <textarea placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required />
          
          <h3>Payment Information</h3>
          <input placeholder="Card Number" required />
          <div className="payment-row">
            <input placeholder="MM/YY" required />
            <input placeholder="CVC" required />
          </div>
          
          <button type="submit" className="checkout-btn">
            Pay ₹{total.toLocaleString()}
          </button>
        </form>

        {/* Order Summary */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map(i => (
              <div key={i.id} className="summary-item">
                <span>{i.title} x{i.qty}</span>
                <span>₹{(i.price * (i.qty || 1)).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <hr />
          <div className="summary-total">
            <strong>Total:</strong>
            <strong>₹{total.toLocaleString()}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
