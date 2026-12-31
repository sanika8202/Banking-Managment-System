import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Balance() {
    const [accountNumber, setAccountNumber] = useState(
        sessionStorage.getItem("accountNumber") || ""
    );

    const [balance, setBalance] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setBalance(null);
        setMessage("");

        try {
            const response = await api.get(
                `/accounts/balance/${accountNumber.trim()}`
            );

            // Backend se balance response receive hoga
            const data = response.data;

            setBalance(
                typeof data === "object" && data !== null
                    ? data.balance
                    : data
            );

        } catch (error) {
            console.error("Balance Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Unable to fetch account balance!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "450px",
            margin: "50px auto",
            padding: "25px",
            border: "1px solid #ccc",
            borderRadius: "10px"
        }}>
            <h1>Check Account Balance</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Account Number"
                    value={accountNumber}
                    onChange={(e) =>
                        setAccountNumber(e.target.value)
                    }
                    required
                />

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Checking..." : "Check Balance"}
                </button>
            </form>

            {balance !== null && (
                <div>
                    <h2>Available Balance</h2>
                    <h1>₹{balance}</h1>
                </div>
            )}

            {message && <p>{message}</p>}

            <br />

            <Link to="/dashboard">Back to Dashboard</Link>
        </div>
    );
}

export default Balance;