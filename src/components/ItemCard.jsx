import { Link } from "react-router-dom";

const formatManufactureDate = (value) => {
  if (!value) return "N/A";

  const datePart = typeof value === "string" ? value.slice(0, 10) : "";
  const parts = datePart.split("-");

  if (parts.length !== 3) return "N/A";

  const [year, month, day] = parts.map(Number);
  if (!year || !month || !day) return "N/A";

  const displayDate = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(displayDate);
};

function ItemCard({ item, onDelete }) {
  return (
    <div className="card">
      <img
        src={item.imageUrl || "https://via.placeholder.com/400x220?text=Item"}
        alt={item.name}
        className="card-image"
      />
      <h3>{item.name}</h3>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Price:</strong> ${item.price}</p>
      <p><strong>Manufacture Date:</strong> {formatManufactureDate(item.manufactureDate)}</p>
      <p>{item.description}</p>

      <div className="card-actions">
        <Link className="btn secondary" to={`/edit-item/${item._id}`}>Edit</Link>
        <button className="btn danger" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
