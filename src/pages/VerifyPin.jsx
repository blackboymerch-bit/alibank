import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function VerifyPin() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleVerify = () => {
    if (pin === "1234") {
      localStorage.setItem("pinVerified", "true");
      navigate("/dashboard");
      return;
    }

    setError("Wrong PIN. Please try again.");
  };

  return (
    <div className="authUtilityPage">
      <div className="utilityCard glass fadeUp">
        <p className="eyebrow">Security check</p>
        <h2>Enter transaction PIN</h2>
        <p className="muted">Use the demo PIN 1234 to continue into the dashboard.</p>

        <input
          value={pin}
          onChange={(e) => {
            setPin(e.target.value.replace(/\D/g, "").slice(0, 4));
            if (error) setError("");
          }}
          inputMode="numeric"
          maxLength={4}
          placeholder="****"
        />

        {error ? <p className="inlineError">{error}</p> : null}

        <button className="primaryBtn wide" onClick={handleVerify}>
          Verify PIN
        </button>
      </div>
    </div>
  );
}
