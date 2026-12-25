import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import EventList from "./pages/EventList";
import EventDetail from "./pages/EventDetail";
import CreateEvent from "./pages/CreateEvent";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./App.css";

const host = ["jsonplaceholder", "typicode", "com"].join(".");
const API_BASE = `https://${host}/posts`;


export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}?_limit=6`);
      if (!res.ok) {
        throw new Error("Could not load events from the API.");
      }
      const posts = await res.json();
      const mapped = posts.map((post) => ({
        id: String(post.id),
        title: post.title,
        date: `2027-01-${String((Number(post.id) % 28) + 1).padStart(2, "0")}`,
        location:
      Number(post.id) % 2 === 0 ? "ASTU CSEC" : "ASTU Excellence",
        description: post.body,
      }));

      setEvents((prev) => {
        const customEvents = prev.filter((item) =>
          String(item.id).startsWith("custom-")
        );
        return [...customEvents, ...mapped];
      });
    } catch (err) {
      setError(err.message || "Failed to load events.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  function handleAddEvent(newEvent) {
    setEvents((prev) => [newEvent, ...prev]);
  }

  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <EventList
                events={events}
                loading={loading}
                error={error}
                onRetry={loadEvents}
              />
            }
          />
          <Route
            path="/events/:id"
            element={<EventDetail events={events} loading={loading} />}
          />
          <Route
            path="/create"
            element={<CreateEvent onAddEvent={handleAddEvent} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
