import "./checkoutform.css";

const CheckoutForm = ({ dataForm, email, handleChangeInput, handleSubmitForm, isLoading }) => {
  return (
    <form onSubmit={handleSubmitForm} className="checkoutform">
      <input className="input-checkoutform" type="text" name="fullname" value={dataForm.fullname} onChange={handleChangeInput} placeholder="Nombre completo" required />
      <input className="input-checkoutform" type="number" name="phone" value={dataForm.phone} onChange={handleChangeInput} placeholder="número de telefono" required />
      <input
        className="input-checkoutform"
        type="email"
        name="email"
        aria-label="Correo de tu cuenta"
        value={email}
        readOnly
      />

      <button className="button-to-buy-checkoutform" type="submit" disabled={isLoading}>
        {
          isLoading
            ? "Procesando compra..."
            : "Confirmar compra"
        }
      </button>
    </form>
  )
}

export default CheckoutForm