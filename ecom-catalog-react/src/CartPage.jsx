const CartPage = ({ cart }) => {
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="card mb-2 p-2">
              <h5>{item.name}</h5>
              <p>₹{item.price}</p>
            </div>
          ))}
          <h4>Total: ₹{total.toFixed(2)}</h4>
        </>
      )}
    </div>
  );
};

export default CartPage;
