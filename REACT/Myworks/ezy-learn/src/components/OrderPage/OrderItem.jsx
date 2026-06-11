import "./order.css";
function OrderItem({ item }) {
  return (
    <div className="order-item">
      <p className="name">{item.name}</p>
      <p> - </p>
      <p className="price">Rs. {item.Price}</p>
    </div>
  );
}

export default OrderItem;
