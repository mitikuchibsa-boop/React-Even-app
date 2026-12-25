import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="detail-card">
      <h1>About Event Hub</h1>
      <p className="detail-body">
        Event Hub is a multi-page React app built with React Router,
        useEffect API loading, and a controlled creation form with per-field
        validation.
      </p>
      <Link to="/" className="btn">
        Browse Events
      </Link>
    </section>
  );
}
