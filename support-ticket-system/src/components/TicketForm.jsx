import React, { useState } from "react";

/**
 * Customer ticket creation form
 */
const TicketForm = ({ setTickets }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issueType: "Bug",
    description: "",
    priority: "Low",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTicket = {
      id: Date.now(),
      ...formData,
      status: "Open",
      notes: "",
    };

    setTickets((prev) => [...prev, newTicket]);

    setFormData({
      name: "",
      email: "",
      issueType: "Bug",
      description: "",
      priority: "Low",
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Raise a Ticket</h2>

      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />

      <select name="issueType" value={formData.issueType} onChange={handleChange}>
        <option>Bug</option>
        <option>Payment</option>
        <option>Login</option>
        <option>Feature</option>
      </select>

      <select name="priority" value={formData.priority} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <textarea
        name="description"
        placeholder="Describe the issue"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit Ticket</button>
    </form>
  );
};

export default TicketForm;
