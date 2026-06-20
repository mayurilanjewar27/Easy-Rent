import "./PropertyCard.css";

function PropertyCard({ title, location, rent, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <div className="card-body">
        <h3>{title}</h3>
        <p>{location}</p>
        <p>₹ {rent}/month</p>

        <button>Rent Now</button>
      </div>
    </div>
  );
}

export default PropertyCard;