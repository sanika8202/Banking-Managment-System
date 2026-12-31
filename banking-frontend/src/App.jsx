import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateAccount from "./pages/CreateAccount";
import Balance from "./pages/Balance";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Transfer from "./pages/Transfer";
import TransactionHistory from "./pages/TransactionHistory";
import AccountStatement from "./pages/AccountStatement";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Register />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-account" element={<CreateAccount />} />

        <Route path="/balance" element={<Balance />} />

        <Route path="/deposit" element={<Deposit />} />

        <Route path="/withdraw" element={<Withdraw />} />

        <Route path="/transfer" element={<Transfer />} />

        <Route path="/transactions" element={<TransactionHistory />} />

        <Route path="/statement" element={<AccountStatement />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;