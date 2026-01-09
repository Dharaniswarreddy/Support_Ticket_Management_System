import React from "react";
import TicketCard from "./TicketCard";

/**
 * Customer ticket list
 */
const TicketList = ({ tickets }) => {
  return (
    <div>
      <h2>Your Tickets</h2>
      {tickets.length === 0 ? (
        <p>No tickets yet.</p>
      ) : (
        tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))
      )}
    </div>
  );
};

export default TicketList;
