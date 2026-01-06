import { useParams } from "react-router-dom";
import services from "../data/services.json";
import StepCard from "../components/StepCard";

function ServiceDetail() {
  const { id } = useParams();
  const service = services.find(s => s.id === id);

  if (!service) return <p>Service not found</p>;

  return (
    <div className="container">
      <h1>{service.title}</h1>
      <h3>What is this?</h3>
      <p>{service.about}</p>

      <h3>Why needed?</h3>
      <p>{service.why}</p>

      <h3>Documents Required</h3>
      <ul>
        {service.documents.map((doc, index) => (
          <li key={index}>{doc}</li>
        ))}
      </ul>

      <h3>Step-by-Step Process</h3>
      {service.steps.map((step, index) => (
        <StepCard key={index} stepNumber={index + 1} stepText={step} />
      ))}

      <div style={{ marginTop: "20px" }}>
        <a href={service.link} target="_blank" rel="noreferrer">
          <button>Go to Official Website</button>
        </a>
      </div>
    </div>
  );
}

export default ServiceDetail;
