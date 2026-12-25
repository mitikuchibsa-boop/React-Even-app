import { Link } from "react-router-dom";

export default function EventList({ events, loading, error, onRetry }) {
  if (loading) {
    return <p className="status">Loading events...</p>;
  }

  if (error) {
    return (
      <div className="status error-box">
        <p>{error}</p>
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="status">
        <p>No events yet.</p>
        <Link to="/create" className="btn">
          Create the first event
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1>Upcoming Events</h1>
        <Link to="/create" className="btn">
          + New Event
        </Link>
      </div>

      <div className="grid">
        {events.map((event) => (
          <article key={event.id} className="card">
            <p className="meta">
              {event.date} · {event.location}
            </p>
            <h2>{event.title}</h2>
            <p className="summary">{event.description}</p>
            <Link to={`/events/${event.id}`} className="details-link">
              View details
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
