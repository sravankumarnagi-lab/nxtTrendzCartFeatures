// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      // calculate total cost
      const totalAmount = cartList.reduce(
        (acc, each) => acc + each.price * each.quantity,
        0
      )

      const onRemoveAll = () => {
        removeAllCartItems()
      }

      return (
        <div className="cart-summary-container">
          <h1 className="order-total-text">
            Order Total: <span className="total-amount">Rs {totalAmount}/-</span>
          </h1>
          <p className="items-count">{cartList.length} Items in cart</p>
          <button type="button" className="checkout-button">
            Checkout
          </button>
          <button
            type="button"
            className="remove-all-button"
            onClick={onRemoveAll}
          >
            Remove All
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary