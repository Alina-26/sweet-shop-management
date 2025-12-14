const SweetCard = ({ sweet }) => {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h4>{sweet.name}</h4>
      <p>Category: {sweet.category}</p>
      <p>Price: ₹{sweet.price}</p>
      <p>In Stock: {sweet.quantity}</p>
    </div>
  );
};

export default SweetCard;
