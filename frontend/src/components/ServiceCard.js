import { useNavigate } from "react-router-dom";

function ServiceCard({ service }) {
  const navigate = useNavigate();
  return (
    <div className="card">
      <h3>{service.title}</h3>
      <p>{service.about}</p>
      <button onClick={() => navigate(`/services/${service.id}`)}>
        Start Guide
      </button>
    </div>
  );
}

export default ServiceCard;
