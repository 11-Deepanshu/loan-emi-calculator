import { IndianRupee } from "lucide-react";
import { useMemo } from "react";
import { calculateLoan } from "../helper";

const Result = ({ amount, interest, tenure, }) => {
    const result = useMemo(() =>
        calculateLoan(Number(amount), Number(interest), Number(tenure))
        , [amount, interest, tenure]);

    const formatCurrency = (value) =>
        Number(value || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

    const interestPercentage =
        result.totalPayment > 0
            ? (result.totalInterest / result.totalPayment) * 100
            : 0;


    return (
        <div className="w-full h-full bg-[#173d79] p-5 md:p-10 flex flex-col justify-between[] gap-4">
            <div className="flex flex-col gap-6 w-full h-full">
                <p className="w-full text-[10px] leading-[1.3px] font-bold font-manrope text-[#b7c9e8] uppercase">
                    YOUR ESTIMATED MONTHLY PAYMENT
                </p>

                <div className="w-full h-auto flex flex-col gap-1">
                    <p className="font-manrope text-4xl tracking-[-1.8px] flex items-center text-white"><IndianRupee size={36} color="#fff" />{formatCurrency(result.emi)}</p>
                    <span className="text-[#b7c9e8] text-sm font-normal">per month</span>

                </div>

                <div className="h-[1px] bg-[#ffffff2b] w-full" />

                {/* total iterest */}
                <div className="w-full flex items-center justify-between">
                    <p className="text-[#c4d2e9] text-xs">Total interest</p>

                    <span className="flex items-center justify-end text-sm text-white">
                        <IndianRupee size={12} color="#fff" />
                        {formatCurrency(result.totalInterest)}
                    </span>

                </div>


                {/* total amount payable */}
                <div className="w-full flex items-center justify-between">
                    <p className="text-[#c4d2e9] text-xs">Total amount payable</p>

                    <span className="flex items-center justify-end text-sm text-white">
                        <IndianRupee size={12} color="#fff" />
                        {formatCurrency(result.totalPayment)}
                    </span>

                </div>

                {/* number of payments */}
                <div className="w-full flex items-center justify-between">
                    <p className="text-[#c4d2e9] text-xs">Number of payments</p>

                    <span className="flex items-center justify-end gap-2 text-sm text-white">
                        {result.months} months
                    </span>

                </div>

                {/* principal */}
                <div className="w-full h-auto p-4 rounded-[10px] bg-[#ffffff0f] border border-[#ffffff21] flex flex-col gap-3">
                    <p className="text-[#dce7f7] text-xs flex items-center justify-between">Principal <span className="flex items-center text-white text-xs"><IndianRupee size={12} color="#fff" /> {formatCurrency(result.principal)}</span></p>

                    {/* Principal Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-[#ffffff2b] overflow-hidden">
                        <div
                            className="h-full rounded-full bg-[#60a5fa] transition-all duration-500"
                            style={{
                                width: `${result.totalPayment > 0
                                    ? (result.principal / result.totalPayment) * 100
                                    : 0}%`
                            }}
                        />
                    </div>

                    <p className="text-[#a9bddb] text-xs flex items-center justify-between">Interest portion <span className="flex items-center text-xs">{interestPercentage.toFixed(2)}% of total </span></p>
                </div>
            </div>


            <div className="text-[#9fb4d5] text-[10px] leading-normal">Calculated using the standard reducing-balance EMI formula.</div>
        </div>
    )

};

export default Result;