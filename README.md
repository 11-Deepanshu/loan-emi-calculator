# 💰 Loan EMI Calculator

A responsive and interactive Loan EMI Calculator built using **React.js, JavaScript, Vite, and Tailwind CSS**. This application helps users calculate their monthly loan instalments (EMI), total interest payable, and total repayment amount based on their loan details.

The project is designed with a clean, modern fintech-style interface to provide users with a simple and smooth calculation experience.

## 🚀 Features

- **Loan Amount Input:** Enter the required loan principal amount in Indian Rupees (₹).
- **Interest Rate Input:** Enter the annual interest rate in percentage.
- **Loan Tenure Input:** Select the loan repayment duration in years.
- **Instant EMI Calculation:** Calculate monthly EMI based on the entered values.
- **Total Interest:** Display the total interest payable throughout the loan tenure.
- **Total Repayment:** Calculate the overall amount payable, including principal and interest.
- **Principal & Interest Breakdown:** Display the principal contribution and interest percentage visually.
- **Input Validation:** Validate user inputs and prevent invalid calculations.
- **Zero Interest Handling:** Support calculations when the interest rate is 0%.
- **Responsive UI:** Optimized for desktop, tablet, and mobile screens.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components |
| JavaScript (ES6+) | EMI calculation and application logic |
| Vite | Development server and build tool |
| Tailwind CSS | Responsive styling and UI design |
| Lucide React | Icons and visual elements |
| React Hooks | State management and optimized calculations |

## 📂 Project Structure

```text
loan-emi-calculator/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Input.jsx
│   │   └── Result.jsx
│   │
│   ├── helper.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

*Note: The structure above represents the intended organization. Adjust the folder names if your actual project structure differs.*

## ⚙️ How the Project Works

### 1. User Input

The user provides three inputs:

- Loan Amount (Principal)
- Annual Interest Rate
- Loan Tenure (Years)

React state management is used to maintain the input values.

### 2. Input Validation

Before performing calculations, the application validates the entered values.

- Loan amount must be greater than zero.
- Interest rate must be a valid non-negative number.
- Loan tenure must be greater than zero.
- Empty or invalid inputs are handled appropriately.

### 3. EMI Calculation

The EMI is calculated using the standard reducing-balance loan formula.

**EMI Formula:**

```text
EMI = P × R × (1 + R)^N
      --------------------
         (1 + R)^N - 1
```

Where:

- P = Principal Loan Amount
- R = Monthly Interest Rate
- N = Total Number of Monthly Instalments

Monthly interest rate:

```javascript
const monthlyRate = interest / 12 / 100;
```

Total number of payments:

```javascript
const months = tenure * 12;
```

### 4. Calculation Logic

The application calculates the EMI using JavaScript.

```javascript
const emi = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
```

The application also calculates:

```javascript
const totalPayment = emi * months;

const totalInterest = totalPayment - principal;
```

### 5. Display Results

The calculated values are displayed dynamically:

- Monthly EMI
- Total Interest Payable
- Total Amount Payable
- Number of Monthly Payments
- Principal Amount
- Interest Contribution Percentage

The principal and interest breakdown is represented visually using a dynamic progress bar.

### 6. React Performance Optimization

The `useMemo` hook is used to memoize calculation results and avoid unnecessary recalculations when unrelated components update.

Reusable components help maintain clean, readable, and maintainable code.

## 💻 Installation & Setup

### Prerequisites

- Node.js installed
- npm installed
- Git installed


## 🧪 Example Calculation

| Input | Value |
|---|---:|
| Loan Amount | ₹10,00,000 |
| Annual Interest Rate | 8.5% |
| Loan Tenure | 20 Years |
| Monthly EMI | ₹8,678.23 |
| Total Interest | ₹10,82,775.20 |
| Total Repayment | ₹20,82,775.20 |

*Values are approximate and may vary slightly due to rounding.*

## 🎯 Project Objective

The objective of this project is to demonstrate practical frontend development skills, including:

- React component development
- State management using React Hooks
- JavaScript mathematical calculations
- Input validation and error handling
- Reusable component architecture
- Responsive UI development
- Dynamic data rendering
- Clean and maintainable code structure

## 🔮 Future Improvements

- Loan amortization schedule
- Year-wise payment breakdown
- Interactive EMI comparison
- Downloadable repayment report
- Integration with backend APIs

## ⚠️ Disclaimer

This calculator provides estimated EMI values using the standard reducing-balance formula. Actual loan payments may vary depending on lender-specific fees, charges, insurance, and loan terms.

## 👨‍💻 Author

**Deepanshu**

Frontend Developer | React.js Developer

GitHub: [11-Deepanshu](https://github.com/11-Deepanshu)

---

⭐ If you find this project useful, consider giving it a star on GitHub.
