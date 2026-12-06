
import { useState } from 'react'
import './App.css'
import Inputs from './components/Inputs'
import Result from './components/Result';

const DEFAULTS = { amount: "1000000", interest: "8.5", tenure: "20" };

// what typing is allowed, and the max value
const RULES = {
  amount: { pattern: /^\d*$/, max: 1000000000 },
  interest: { pattern: /^\d*\.?\d{0,2}$/, max: 50 },
  tenure: { pattern: /^\d*\.?\d{0,2}$/, max: 40 },
};


function App() {
  const [amount, setAmount] = useState(DEFAULTS.amount);
  const [interest, setInterest] = useState(DEFAULTS.interest);
  const [tenure, setTenure] = useState(DEFAULTS.tenure);

  const setters = { amount: setAmount, interest: setInterest, tenure: setTenure };

  const handleReset = () => {
    setAmount(DEFAULTS.amount);
    setInterest(DEFAULTS.interest);
    setTenure(DEFAULTS.tenure);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const rule = RULES[name];
    if (!rule) return;

    // allow clearing the field
    if (value === "") {
      setters[name]("");
      return;
    }

    // block letters, minus signs, multiple dots, too many decimals
    if (!rule.pattern.test(value)) return;

    // block values above the maximum
    if (Number(value) > rule.max) return;

    // drop leading zeros ("007" -> "7") but keep "0." and "0"
    const cleaned = value.replace(/^0+(?=\d)/, "");
    setters[name](cleaned);
  };

  return (
    <div className='w-full h-full p-4 bg-white'>

      {/* navbar */}
      <div className='w-full border-b p-4 md:p-6 flex items-center justify-between gap-2'>
        <h1 className='text-[#17243b] text-xl font-bold font-manrope'>Emi <span className='text-[#2866d8]'>Calculator</span></h1>

        <p className='text-[#8490a3] text-xs font-sans'>Simple tools for smarter decisions</p>

      </div>

      {/* heading and calculation component */}
      <div className='w-full h-full flex flex-col items-start gap-4 p-4 md:p-6'>
        <p className='flex items-center gap-2 text-[#2866d8] text-xs tracking-[1.4px] font-bold'>
          <span className='w-2 h-2 rounded-[50%] bg-[#21b58b] shadow-[0,0,0,4px,rgb(222,247,239)]'></span>
          Loan Planner
        </p>

        <h1 className='w-full h-auto text-[#17243b] text-5xl md:text-6xl tracking-[-2.6px] font-bold font-manrope'>Plan you loan.
          <br />
          <span className='text-[#2866d8]'>Know your EMI.</span>
        </h1>

        <p className='text-[#718096] text-sm md:text-base leading-1.7 font-normal'>Adjust the details below to estimate your monthly payment and understand the total cost of your loan.</p>

        {/* come to calculation */}
        <div className='w-full h-full border border-[#e5eaf1] overflow-hidden rounded-[18px] shadow-[0,14px,45px,rgba(32,54,91,.07)] grid grid-cols-1 md:grid-cols-2'>

          <Inputs
            amount={amount}
            interest={interest}
            tenure={tenure}
            onReset={handleReset}
            onChange={handleChange}
          />

          {/* result */}
          <Result amount={amount} interest={interest} tenure={tenure} />
        </div>
      </div>

    </div>
  )
}

export default App
