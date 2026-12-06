import { IndianRupee, Info, Percent } from "lucide-react";

const inputClass =
    "bg-[#fbfcfe] border border-[#dfe5ee] rounded-lg outline-none font-semibold px-4 w-full h-12 focus:border-[#2866d8]";
const labelClass =
    "text-sm font-bold text-[#34435b] flex items-center justify-between gap-1";

const Inputs = ({ amount, interest, tenure, onReset, onChange }) => {
    return (
        <div className="w-full h-full bg-white p-5 md:p-10 flex flex-col gap-4">
            <div className="w-full flex items-center justify-between">
                <h4 className="w-full flex flex-col text-xl font-bold font-manrope text-black">
                    Loan Details
                    <span className="text-[#8792a4] text-xs font-normal">Enter your loan information</span>
                </h4>
                <button type="button" className="text-[#2866d8] font-bold text-sm hover:underline" onClick={onReset}>
                    Reset
                </button>
            </div>

            {/* amount */}
            <div className="w-full flex flex-col gap-2">
                <label htmlFor="amount" className={labelClass}>
                    Loan amount
                    <span className="text-[#8b96a8] text-xs font-semibold flex items-center gap-1">
                        INR <IndianRupee size={12} color="#8b96a8" />
                    </span>
                </label>
                <input id="amount" type="text" inputMode="numeric" name="amount" value={amount}
                    onChange={onChange} placeholder="Enter loan amount" className={inputClass} />
                <span className="text-[#9aa4b3] text-xs w-full">Enter an amount between ₹1 and ₹1,00,00,00,000</span>
            </div>

            {/* interest */}
            <div className="w-full flex flex-col gap-2">
                <label htmlFor="interest" className={labelClass}>
                    Interest rate
                    <span className="text-[#8b96a8] text-xs font-semibold flex items-center gap-1">
                        <Percent size={12} color="#8b96a8" /> per year
                    </span>
                </label>
                <input id="interest" type="text" inputMode="decimal" name="interest" value={interest}
                    onChange={onChange} placeholder="Enter interest rate" className={inputClass} />
                <span className="text-[#9aa4b3] text-xs w-full">Annual interest rate (0% to 50%)</span>
            </div>

            {/* tenure */}
            <div className="w-full flex flex-col gap-2">
                <label htmlFor="tenure" className={labelClass}>
                    Loan tenure
                    <span className="text-[#8b96a8] text-xs font-semibold">Years</span>
                </label>
                <input id="tenure" type="text" inputMode="decimal" name="tenure" value={tenure}
                    onChange={onChange} placeholder="Enter tenure in years" className={inputClass} />
                <span className="text-[#9aa4b3] text-xs w-full">Choose a tenure up to 40 years</span>
            </div>

            <p className="flex items-center gap-2 p-3 bg-[#f4f7fc] text-[#78869a] text-xs leading-normal rounded-lg w-full">
                <Info size={12} color="#78869a" className="shrink-0" />
                This is an estimate. Your lender's actual offer may differ due to fees, compounding, and other terms.
            </p>
        </div>
    );
};

export default Inputs;