import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Registration successful! (Demo)");
  }

  return (
    <div style={{ maxWidth: 400, margin: "0 auto" }}>
      <h2 style={{ color: "#6366f1", fontWeight: 700, marginBottom: 24 }}>
        Create Your Account
      </h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          background: "#f3f4f6",
          padding: 24,
          borderRadius: 12,
          boxShadow: "0 2px 8px rgba(99,102,241,0.08)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{
            padding: 12,
            borderRadius: 8,
            border: "1px solid #c7d2fe",
            fontSize: "1rem",
          }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{
            padding: 12,
            borderRadius: 8,
            border: "1px solid #c7d2fe",
            fontSize: "1rem",
          }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{
            padding: 12,
            borderRadius: 8,
            border: "1px solid #c7d2fe",
            fontSize: "1rem",
          }}
        />
        <button
          type="submit"
          style={{
            background: "#6366f1",
            color: "#fff",
            padding: "12px 0",
            borderRadius: 8,
            fontWeight: 600,
            fontSize: "1.1rem",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(99,102,241,0.08)",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}