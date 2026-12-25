import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function EventDetail({ events, loading }) {
  const { id } = useParams();
  const existingEvent = events.find((item) => String(item.id) === String(id));

  const [fetchedEvent, setFetchedEvent] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  useEffect(() => {
    if (existingEvent || loading) {
      return;
    }

    let ignore = false;
    setDetailLoading(true);
    setDetailError("");

  const host = ["jsonplaceholder", "typicode", "com"].join(".");
  fetch(`https://${host}/posts/${encodeURIComponent(id)}`)

      .then((res) => {
        if (!res.ok) {
          throw new Error("Event not found.");
        }
        return res.json();
      })
      .then((post) => {
        if (ignore) return;
        setFetchedEvent({
          id: String(post.id),
          title: post.title,
          date: `2027-01-${String((Number(post.id) % 28) + 1).padStart(2, "0")}`,
          location: Number(post.id) % 2 === 0 ? "ASTU CSEC" : "ASTU Excellence",
          description: post.body,
        });
      })
      .catch(() => {
        if (!ignore) {
          setDetailError("We could not find an event with that ID.");
        }
      })
      .finally(() => {
        if (!ignore) {
          setDetailLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [id, existingEvent, loading]);

  const event = existingEvent || fetchedEvent;

  if (loading || detailLoading) {
    return <p className="status">Loading event details...</p>;
  }

  if (detailError || !event) {
    return (
      <div className="status error-box">
        <p>{detailError || "Event not found."}</p>
        <Link to="/" className="btn">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <article className="detail-card">
      <Link to="/" className="back-link">
        ← Back to Events
      </Link>
      <p className="meta">
        Event #{event.id} · {event.date} · {event.location}
      </p>
      <h1>{event.title}</h1>
      <p className="detail-body">{event.description}</p>
    </article>
  );
}
