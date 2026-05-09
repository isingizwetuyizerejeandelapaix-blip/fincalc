import { useState } from "react";
import BankList from "./BankList";
import LoanCalc from "./LoanCalc";
import LoanResults from "./LoanResults";
import { calcLoan } from "../../utils/loanCalc";

export default function LoanSection() {
  const [step, setStep] = useState("banks"); // banks | calculator | results
  const [selectedBank, setSelectedBank] = useState(null);
  const [loanType, setLoanType] = useState("");
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(16);
  const [months, setMonths] = useState(24);
  const [results, setResults] = useState(null);

  function handleSelectBank(bank) {
    setSelectedBank(bank);
    setRate(+((bank.rateMin + bank.rateMax) / 2).toFixed(1));
    setLoanType(bank.types[0]);
    setMonths(bank.terms[1] || bank.terms[0]);
    setStep("calculator");
  }

  function handleCalculate() {
    setResults(calcLoan(amount, rate, months));
    setStep("results");
  }

  if (step === "banks") {
    return <BankList onSelect={handleSelectBank} />;
  }

  if (step === "calculator") {
    return (
      <LoanCalc
        bank={selectedBank}
        loanType={loanType}
        setLoanType={setLoanType}
        amount={amount}
        setAmount={setAmount}
        rate={rate}
        setRate={setRate}
        months={months}
        setMonths={setMonths}
        onBack={() => setStep("banks")}
        onCalculate={handleCalculate}
      />
    );
  }

  if (step === "results") {
    return (
      <LoanResults
        bank={selectedBank}
        amount={amount}
        rate={rate}
        months={months}
        results={results}
        onBack={() => setStep("calculator")}
        onReset={() => setStep("banks")}
      />
    );
  }

  return null;
}
