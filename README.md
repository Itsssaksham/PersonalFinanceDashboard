# How To Use Personal Finance Dashboard For Dummies

A simple finance dashboard that lets you track income/expenses, manage stock/crypto holdings with live prices, view net worth, and see an expense breakdown chart.

🛠 How to Run the Project

1️⃣ Clone the repo
  git clone https://github.com/<your-username>/PersonalFinanceDashboard.git
  cd PersonalFinanceDashboard

2️⃣ Backend Setup
  Open a terminal and run these:
    cd backend
    npm install

3️⃣ Create a .env file inside backend:
  paste all this:
    MONGO_URI=mongodb://127.0.0.1:27017/finance_dashboard
    JWT_SECRET=your_secret
    ALPHAVANTAGE_API_KEY=your_api_key
    CLIENT_URL=http://localhost:5173

4️⃣ Start backend:
  npm start

5️⃣ Frontend Setup
    Open a second terminal and run these:
        cd frontend
        npm install
        npm run dev
  
6️⃣ Open in browser:
    http://localhost:5173
