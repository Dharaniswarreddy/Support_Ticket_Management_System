import React, { useState } from "react";
import TicketCard from "./TicketCard";

const SupportDashboard = ({ tickets, setTickets }) => {
  const [filter, setFilter] = useState("");

  // 🔹 Dashboard Counters
  const openCount = tickets.filter(t => t.status === "Open").length;
  const inProgressCount = tickets.filter(t => t.status === "In Progress").length;
  const resolvedCount = tickets.filter(t => t.status === "Resolved").length;

  const updateTicket = (id, data) => {
    setTickets(
      tickets.map(t =>
        t.id === id ? { ...t, ...data } : t
      )
    );
  };

  const filteredTickets = filter
    ? tickets.filter(
        t => t.status === filter || t.priority === filter
      )
    : tickets;

  return (
    <div>
      <h2>Support Dashboard</h2>

      {/* ✅ Dashboard Counters */}
      <div className="dashboard-counters">
        <span>🟡 Open: {openCount}</span>
        <span>🔵 In Progress: {inProgressCount}</span>
        <span>🟢 Resolved: {resolvedCount}</span>
      </div>

      {/* Filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        <option value="High">High Priority</option>
      </select>

      {filteredTickets.map(ticket => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          isSupport
          updateTicket={updateTicket}
        />
      ))}
    </div>
  );
};

export default SupportDashboard;
