import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateEvent({ onAddEvent }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const nextErrors = {};

    if (title.trim().length < 3) {
      nextErrors.title = "Title must be at least 3 characters.";
    }
    if (!date) {
      nextErrors.date = "Please choose an event date.";
    }
    if (location.trim().length < 2) {
      nextErrors.location = "Location must be at least 2 characters.";
    }
    if (description.trim().length < 10) {
      nextErrors.description = "Description must be at least 10 characters.";
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onAddEvent({
      id: `custom-${Date.now()}`,
      title: title.trim(),
      date,
      location: location.trim(),
      description: description.trim(),
    });

    navigate("/");
  }

  return (
    <section className="form-card">
      <h1>Create Event</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="title">Event Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors({ ...errors, title: "" });
            }}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (errors.date) setErrors({ ...errors, date: "" });
            }}
          />
          {errors.date && <p className="field-error">{errors.date}</p>}
        </div>

        <div className="field">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (errors.location) setErrors({ ...errors, location: "" });
            }}
          />
          {errors.location && <p className="field-error">{errors.location}</p>}
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) {
                setErrors({ ...errors, description: "" });
              }
            }}
          />
          {errors.description && (
            <p className="field-error">{errors.description}</p>
          )}
        </div>

        <button type="submit" className="btn">
          Publish Event
        </button>
      </form>
    </section>
  );
}
