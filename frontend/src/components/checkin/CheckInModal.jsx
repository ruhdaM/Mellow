import "./CheckInModal.css";
import { X, Angry, Frown, Meh, Smile, Laugh } from "lucide-react";
import { useState } from "react";

const moodOptions = [
  { label: "Very Bad", icon: Angry },
  { label: "Bad", icon: Frown },
  { label: "Okay", icon: Meh },
  { label: "Good", icon: Smile },
  { label: "Very Good", icon: Laugh },
];

const CheckInModal = ({ onClose, onSuccess }) => {
  const [mood, setMood] = useState("");
  const [sleep, setSleep] = useState("");
  const [energy, setEnergy] = useState(5);
  const [stress, setStress] = useState(5);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!mood) {
      setError("Please select your mood.");
      return;
    }

    const payload = {
      mood,
      sleep: Number(sleep),
      energy,
      stress,
      notes: notes.trim() || null,
    };

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:8000/checkins", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      onSuccess(data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to submit check-in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="checkin-modal">
        <header className="modal-header">
          <div>
            <h2>Daily Check-in</h2>
            <p>How are you feeling today?</p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close check-in"
          >
            <X size={22} />
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="mood-options">
            {moodOptions.map((option) => {
              const Icon = option.icon;

              return (
                <button
                  key={option.label}
                  type="button"
                  className={`mood-option ${mood === option.label ? "selected" : ""}`}
                  aria-pressed={mood === option.label}
                  onClick={() => {
                    setMood(option.label);
                    setError("");
                  }}
                >
                  <Icon size={28} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-group">
            <label htmlFor="sleep">Sleep duration (hours)</label>

            <input
              id="sleep"
              type="number"
              min="0"
              max="24"
              step="0.5"
              placeholder="e.g. 7.5"
              value={sleep}
              onChange={(e) => setSleep(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <div className="slider-header">
              <label htmlFor="energy">Energy level</label>
              <span className="slider-value"> {energy}/10</span>
            </div>

            <input
              id="energy"
              type="range"
              min="1"
              max="10"
              step="1"
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <div className="slider-header">
              <label htmlFor="stress">Stress level</label>
              <span className="slider-value"> {stress}/10</span>
            </div>

            <input
              id="stress"
              type="range"
              min="1"
              max="10"
              step="1"
              value={stress}
              onChange={(e) => setStress(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes (optional)</label>

            <textarea
              id="notes"
              rows={3}
              maxLength={500}
              placeholder="Anything on your mind today?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <span className="character-count">{notes.length}/500</span>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>

            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Check-in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckInModal;
