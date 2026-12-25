import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="status error-box">
      <h1>404 — Page Not Found</h1>
      <p>The route you opened does not exist in Event Hub.</p>
      <Link to="/" className="btn">
        Go back home
      </Link>
    </section>
  );
}
