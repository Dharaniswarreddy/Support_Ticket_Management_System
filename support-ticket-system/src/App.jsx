import React, { useEffect, useState } from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import SupportDashboard from "./components/SupportDashboard";

const App = () => {
  const [role, setRole] = useState("customer"); 
  // customer | employee | admin

  const [tickets, setTickets] = useState([]);

  // Load tickets
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(data);
  }, []);

  // Save tickets
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  return (
    <div className="app">
      <h1>🎫 Support Ticket Management System</h1>

      {/* Role switch for demo */}
      <div className="role-switch">
        <button onClick={() => setRole("customer")}>Customer</button>
        <button onClick={() => setRole("employee")}>Employee</button>
        <button onClick={() => setRole("admin")}>Admin</button>
      </div>

      {role === "customer" && (
        <>
          <TicketForm setTickets={setTickets} />
          <TicketList tickets={tickets} />
        </>
      )}

      {(role === "employee" || role === "admin") && (
        <SupportDashboard tickets={tickets} setTickets={setTickets} />
      )}
    </div>
  );
};

export default App;
