import "../styles/services.css";

export default function Services({Title}) {
  return (
    <section id='services' className="services-section">
      <h2>{Title}</h2>
      <div className="services-list">
        <div className="service-item">
          <h3>Custom Ice Cream Cake</h3>
          <p>
            perfect for birthdays,celebrations and special occassions. Made to
            order with your favourite flavours
          </p>
        </div>
        <div className="service-item">
          <h3>Catering and events</h3>
          <p>
            We bring the scoop to your party! Book us for weddings events or other functions.
          </p>
        </div>
        <div className="service-item">
          <h3>seasonal Flavours</h3>
          <p>
            Enjoy uniquie, limited time flavours inspired by the season.
          </p>
        </div>
      </div>
    </section>
  );
}
