import { useState } from "react";
import TaxTypeSelect from "./TaxTypeSelect";
import PersonalTax from "./PersonalTax";
import BusinessTax from "./BusinessTax";

export default function TaxSection() {
  const [mode, setMode] = useState("choose"); // choose | personal | business

  if (mode === "choose") {
    return <TaxTypeSelect onSelect={setMode} />;
  }
  if (mode === "personal") {
    return <PersonalTax onBack={() => setMode("choose")} />;
  }
  if (mode === "business") {
    return <BusinessTax onBack={() => setMode("choose")} />;
  }

  return null;
}
