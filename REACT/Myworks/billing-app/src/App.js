import { useState } from "react";

export default function App() {
  const [amount, setAmount] = useState(0);
  const [tip1, setTip1] = useState(0);
  const [tip2, setTip2] = useState(0);
  const avgTip = amount * ((tip1 + tip2) / 2 / 100);
  console.log(avgTip);

  function onReset() {
    setAmount(0);
    setTip1(0);
    setTip2(0);
  }
  return (
    <div className="app">
      <Bill amount={amount} onAmountChange={setAmount} />
      <Tip tip={tip1} onTipChange={setTip1}>
        How did u like the service ?
      </Tip>
      <Tip tip={tip2} onTipChange={setTip2}>
        How did ur friend like your service ?
      </Tip>
      <TotalCalc amount={amount} avgTip={avgTip} />
      <Reset onReset={onReset} />
    </div>
  );
}

function Bill({ amount, onAmountChange }) {
  return (
    <div>
      <label placeholder="Bill value">How much is the bill ?</label>
      <input
        type="text"
        value={amount}
        onChange={(e) => onAmountChange(Number(e.target.value))}
      />
    </div>
  );
}

function Tip({ tip, onTipChange, children }) {
  return (
    <div>
      <label>{children}</label>
      <select value={tip} onChange={(e) => onTipChange(Number(e.target.value))}>
        <option value="0">Bad service - 0%</option>
        <option value="5">Satisfied service - 5%</option>
        <option value="10">Good service - 10%</option>
        <option value="20">Aamazing service - 20%</option>
      </select>
      {tip}
    </div>
  );
}

function TotalCalc({ amount, avgTip }) {
  return (
    <div>
      {amount !== 0 ? (
        <h3>
          Total Cost is ${amount + avgTip} (${amount} + ${avgTip})
        </h3>
      ) : (
        " "
      )}
    </div>
  );
}

function Reset({ onReset }) {
  return (
    <div>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}
