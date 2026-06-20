import "./Properties.css";
import { useNavigate } from "react-router-dom";
import properties from "../../Data/properties.json";

const localImages = import.meta.glob("../../Data/*.{jpg,jpeg,png,svg}", { eager: true });
const imageMap = Object.fromEntries(
  Object.entries(localImages).map(([path, module]) => {
    const fileName = path.split("/").pop();
    return [fileName, module.default];
  })
);

function Properties() {
  const navigate = useNavigate();

  const handleRent = () => {
    navigate("/contact");
  };

  return (
    <div className="properties">
      <h1>Available Properties</h1>

      <div className="property-grid">
        {properties.map((property) => {
          const imageSrc =
            property.image.startsWith("http") || property.image.startsWith("data:")
              ? property.image
              : imageMap[property.image] || property.image;

          return (
            <div className="property-card" key={property.id}>
              <img src={imageSrc} alt={property.title} />

              <div className="property-info">
                <h3>{property.title}</h3>
                <p>{property.location}</p>
                <h4>₹ {property.rent}/month</h4>

                <button
                  type="button"
                  onClick={handleRent}
                  className="rent-btn"
                >
                  Rent Now
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );}

export default Properties;