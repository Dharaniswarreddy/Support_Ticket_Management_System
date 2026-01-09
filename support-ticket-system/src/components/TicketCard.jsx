import React from "react";

/**
 * Ticket display card
 */
const TicketCard = ({ ticket, isSupport, updateTicket }) => {
  return (
    <div className="card">
      <p><strong>Name:</strong> {ticket.name}</p>
      <p><strong>Email:</strong> {ticket.email}</p>
      <p><strong>Issue:</strong> {ticket.issueType}</p>
      <p><strong>Priority:</strong> {ticket.priority}</p>
      <p><strong>Status:</strong> {ticket.status}</p>
      <p>{ticket.description}</p>

      {isSupport && (
        <>
          <select
            value={ticket.status}
            onChange={(e) =>
              updateTicket(ticket.id, { status: e.target.value })
            }
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <textarea
            placeholder="Internal notes"
            value={ticket.notes}
            onChange={(e) =>
              updateTicket(ticket.id, { notes: e.target.value })
            }
          />
        </>
      )}
    </div>
  );
};

export default TicketCard;
