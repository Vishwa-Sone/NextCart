import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Cart.css'
import { convertToRupees, formatRupees, formatPriceInRupees } from '../utils/currency'

const Cart = () => {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get('http://localhost:4000/carts')
      .then(({ data }) => setCartItems(data))
      .catch(() => setError('Your cart could not be loaded. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const handleRemove = async (itemId) => {
    try {
      await axios.delete(`http://localhost:4000/carts/${itemId}`)
      setCartItems((items) => items.filter((item) => item.id !== itemId))
      toast.success('Item removed from cart')
    } catch {
      toast.error('Could not remove this item')
    }
  }

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + convertToRupees(item.price, item.currency) * Number(item.quantity || 1),
    0
  )

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div>
          <p className="cart-eyebrow">Your NextCart bag</p>
          <h1>Your cart<span>.</span></h1>
          {!loading && !error && (
            <p className="cart-description">
              {cartItems.length} {cartItems.length === 1 ? 'thoughtful find' : 'thoughtful finds'} ready for you.
            </p>
          )}
        </div>
        <Link className="cart-continue-link" to="/usersportal/products">
          Continue shopping <span aria-hidden="true">↗</span>
        </Link>
      </header>

      {loading ? (
        <p className="cart-state" role="status">Loading your cart...</p>
      ) : error ? (
        <p className="cart-state cart-error" role="alert">{error}</p>
      ) : cartItems.length === 0 ? (
        <section className="cart-empty">
          <span className="cart-empty-icon" aria-hidden="true">♡</span>
          <h2>A little room for something good.</h2>
          <p>Your cart is empty for now. Find something you’ll love coming back to.</p>
          <Link className="cart-shop-button" to="/usersportal/products">
            Explore products <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : (
        <section className="cart-layout" aria-label="Shopping cart">
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title || 'Cart product'} />
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-category">NextCart find</p>
                  <h2>{item.title}</h2>
                  <p className="cart-item-quantity">
                    Quantity <span>{item.quantity || 1}</span>
                  </p>
                </div>
                <div className="cart-item-end">
                  <strong>{formatPriceInRupees(Number(item.price || 0) * Number(item.quantity || 1), item.currency)}</strong>
                  <button
                    className="cart-remove-button"
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Remove ${item.title} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <p className="cart-eyebrow">Order summary</p>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <strong>{formatRupees(subtotal)}</strong>
            </div>
            <div className="cart-summary-row cart-shipping">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="cart-summary-total">
              <span>Total</span>
              <strong>{formatRupees(subtotal)}</strong>
            </div>
            <button
              className="cart-checkout-button"
              type="button"
              onClick={() => toast.info('Checkout is coming soon')}
            >
              Continue to checkout <span aria-hidden="true">→</span>
            </button>
            <p className="cart-summary-note">Secure checkout · Easy 30-day returns</p>
          </aside>
        </section>
      )}
    </main>
  )
}

export default Cart
