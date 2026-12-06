
export const calculateLoan = (amount, interest, tenure) => {
    const principal = amount;
    const monthlyRate = interest / 12 / 100;
    const months = tenure * 12;

    if (principal <= 0 || months <= 0 || interest < 0) {
        return {
            emi: 0,
            totalInterest: 0,
            totalPayment: 0,
            months: 0,
            principal: 0,
        };
    }

    const emi = monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate *
            Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
        emi,
        totalInterest,
        totalPayment,
        months,
        principal,
    };
};
