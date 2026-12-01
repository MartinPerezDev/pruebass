import { createContext, useEffect, useState } from "react";

//creamos el context de nuestro carrito
const CartContext = createContext();

const CartProvider = ({ children }) => {
  const cartLocalStorage = JSON.parse(localStorage.getItem("cart-ecommerce"));
  const [cart, setCart] = useState(cartLocalStorage ? cartLocalStorage : []);

  useEffect(() => {
    //cada vez que cart se actualice, guardamos los productos en localStorage
    localStorage.setItem("cart-ecommerce", JSON.stringify(cart));
  }, [cart]);

  const addProductInCart = (newProduct) => {
    //si el producto se encuentra en el carrito, sumar sus cantidades
    if (isInCart(newProduct.id)) {
      const indexProduct = cart.findIndex(productCart => productCart.id === newProduct.id);
      const newCart = [...cart];
      newCart[indexProduct].quantity = newCart[indexProduct].quantity + newProduct.quantity;
      setCart(newCart);
    } else {
      //caso contrario agregarlo como nuevo
      setCart([...cart, newProduct])
    }
  }

  const isInCart = (productId) => {
    return cart.some(productCart => productCart.id === productId);
  }

  const deleteProductById = (productId) => {
    const productsFiltered = cart.filter((productCart) => productCart.id !== productId);
    setCart(productsFiltered);
  }

  const deleteCart = () => {
    setCart([]);
  }

  const totalQuantity = () => {
    const quantity = cart.reduce((total, productCart) => total + productCart.quantity, 0);
    return quantity;
  }

  const totalPrice = () => {
    return cart.reduce((total, productCart) => total + (productCart.price * productCart.quantity), 0);
  };

  console.log(cart)

  return (
    <CartContext.Provider value={{ cart, addProductInCart, deleteProductById, deleteCart, totalQuantity, totalPrice, isInCart }} >
      {children}
    </CartContext.Provider>
  )
}

export { CartContext, CartProvider }