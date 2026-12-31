import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function TransactionHistory() {
    const [accountId, setAccountId] = useState("");
    const [transactions, setTransactions] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setTransactions([]);

        try {
            const response = await api.get(
                `/transactions/history/${accountId}`
            );

            setTransactions(response.data);

            if (response.data.length === 0) {
                setMessage("No transactions found.");
            }

        } catch (error) {
            console.error("History Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Unable to fetch transaction history!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "900px",
            margin: "40px auto",
            padding: "25px"
        }}>
            <h1>Transaction History</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    placeholder="Enter Account ID"
                    value={accountId}
                    onChange={(e) =>
                        setAccountId(e.target.value)
                    }
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Loading..." : "View History"}
                </button>
            </form>

            {message && <p>{message}</p>}

            {transactions.length > 0 && (
                <div style={{ overflowX: "auto" }}>
                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            marginTop: "25px",
                            borderCollapse: "collapse"
                        }}
                    >
                        <thead>
                            <tr>
                                <th>Reference</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Description</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {transactions.map((transaction) => (
                                <tr key={transaction.id}>
                                    <td>
                                        {transaction.transactionReference}
                                    </td>
                                    <td>
                                        {transaction.transactionType}
                                    </td>
                                    <td>
                                        ₹{transaction.amount}
                                    </td>
                                    <td>
                                        {transaction.status}
                                    </td>
                                    <td>
                                        {transaction.description}
                                    </td>
                                    <td>
                                        {transaction.transactionDate
                                            ? new Date(
                                                transaction.transactionDate
                                            ).toLocaleString()
                                            : "-"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <br />

            <Link to="/dashboard">
                Back to Dashboard
            </Link>
        </div>
    );
}

export default TransactionHistory;