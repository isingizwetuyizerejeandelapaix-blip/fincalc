import { useState } from "react";
import Nav from "./components/shared/Nav";
import Home from "./components/Home";
import LoanSection from "./components/loan/LoanSection";
import TaxSection from "./components/tax/TaxSection";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb" }}>
      <Nav page={page} setPage={setPage} />
      <div style={{ paddingBottom: "3rem" }}>
        {page === "home" && <Home setPage={setPage} />}
        {page === "loan" && <LoanSection />}
        {page === "tax" && <TaxSection />}
      </div>
    </div>
  );
}
