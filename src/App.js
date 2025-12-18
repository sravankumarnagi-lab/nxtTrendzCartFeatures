import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  // Add item to cart. If it already exists, increase its quantity.
  addCartItem = product => {
    this.setState(prevState => {
      const {cartList} = prevState
      const productObject = cartList.find(each => each.id === product.id)
      const quantityToAdd = product.quantity ? product.quantity : 1

      if (productObject) {
        return {
          cartList: cartList.map(each =>
            each.id === product.id
              ? {...each, quantity: each.quantity + quantityToAdd}
              : each,
          ),
        }
      }

      const newProduct = {...product, quantity: quantityToAdd}
      return {cartList: [...cartList, newProduct]}
    })
  }

  // Remove a single item by id
  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(each => each.id !== id),
    }))
  }

  // Remove all items
  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  // Increment quantity for a product
  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(each =>
        each.id === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    }))
  }

  // Decrement quantity; if it becomes 0 remove the product
  decrementCartItemQuantity = id => {
    this.setState(prevState => {
      const productObject = prevState.cartList.find(each => each.id === id)

      if (!productObject) {
        return null
      }

      if (productObject.quantity > 1) {
        return {
          cartList: prevState.cartList.map(each =>
            each.id === id ? {...each, quantity: each.quantity - 1} : each,
          ),
        }
      }

      // quantity === 1 => remove the item
      return {
        cartList: prevState.cartList.filter(each => each.id !== id),
      }
    })
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App