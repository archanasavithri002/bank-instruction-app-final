import services from "../data/services.json";
import ServiceCard from "../components/ServiceCard";

function Services() {
  return (
    <div className="container">
      <h2>Available Services</h2>
      {services.map(service => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}

export default Services;
