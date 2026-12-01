import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import CheckoutForm from "../CheckoutForm/CheckoutForm.jsx";
import { db } from "../../service/firebase.js";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { AuthContext } from "../../context/AuthContext";
import "./checkout.css";

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const [dataForm, setDataForm] = useState({
    fullname: "",
    phone: ""
  });
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { cart, totalPrice, deleteCart } = useContext(CartContext);

  const handleChangeInput = (event) => {
    setDataForm({ ...dataForm, [event.target.name]: event.target.value });
  }

  const handleSubmitForm = async (event) => {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    //Falta validar user y que el carrito no este vacio
    if (!cart.length) {
      setError("El carrito está vacío.");
      setIsLoading(false);
      return;
    }

    const order = {
      userId: user.uid,
      buyer: { ...dataForm, email: user.email },
      products: cart.map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity
      })),
      total: totalPrice(),
      date: serverTimestamp()
    }

    try {
      const orderRef = collection(db, "orders");
      const response = await addDoc(orderRef, order);

      //si la orden salio bien, mostramos el id y vaciamos el carrito
      setOrderId(response.id);
      deleteCart();
    } catch (error) {
      setError("No se pudo confirmar la compra. Intentá nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>
      {
        orderId === null ? (
          <CheckoutForm
            dataForm={dataForm}
            email={user.email}
            handleChangeInput={handleChangeInput}
            handleSubmitForm={handleSubmitForm}
            isLoading={isLoading}
          />
        ) : (
          <div>
            <h2>Orden generada correctamente! ❤️</h2>
            <h3>Guarde el id de su orden: {orderId}</h3>
          </div>
        )
      }
      {error && <p role="alert" className="alert-error">{error}</p>}
    </div>
  )
}

export default Checkout