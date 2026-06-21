import React, { useState } from "react";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://formspree.io/f/mpqgawpa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0A0A",
        color: "white",
        fontFamily: "sans-serif",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "60px" }}>LIKE ❤️</h1>

        <p style={{ fontSize: "24px" }}>No words. Just love.</p>

        <p
          style={{
            opacity: 0.7,
            lineHeight: 1.6,
            marginTop: "30px",
          }}
        >
          A social network where the only interaction is a like. No comments. No
          followers. No dislikes. Every post competes on a leaderboard that
          resets every 24 hours.
        </p>

        {!showForm && !submitted && (
          <button
            onClick={() => setShowForm(true)}
            style={{
              marginTop: "30px",
              padding: "15px 30px",
              borderRadius: "50px",
              border: "none",
              fontSize: "18px",
              cursor: "pointer",
              background: "#FF4B4B",
              color: "white",
              fontWeight: "bold",
            }}
          >
            Join Waitlist
          </button>
        )}

        {showForm && !submitted && (
          <form
            onSubmit={handleSubmit}
            style={{
              marginTop: "30px",
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "15px 20px",
                borderRadius: "50px",
                border: "2px solid #333",
                fontSize: "16px",
                minWidth: "250px",
                background: "#1A1A1A",
                color: "white",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "15px 30px",
                borderRadius: "50px",
                border: "none",
                fontSize: "16px",
                cursor: loading ? "wait" : "pointer",
                background: "#FF4B4B",
                color: "white",
                fontWeight: "bold",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Joining..." : "Submit"}
            </button>
          </form>
        )}

        {submitted && (
          <p
            style={{
              marginTop: "30px",
              fontSize: "20px",
              color: "#4ADE80",
              fontWeight: "bold",
            }}
          >
            You're on the list!
          </p>
        )}

        {error && (
          <p
            style={{
              marginTop: "15px",
              fontSize: "16px",
              color: "#FF6B6B",
            }}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
