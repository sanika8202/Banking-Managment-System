import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AccountStatement() {
    const [accountNumber, setAccountNumber] = useState(
        sessionStorage.getItem("accountNumber") || ""
    );

    const [statement, setStatement] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setStatement([]);

        try {
            const response = await api.get(
                `/transactions/statement/${accountNumber.trim()}`
            );

            setStatement(response.data);

            if (response.data.length === 0) {
                setMessage("No account statement found.");
            }

        } catch (error) {
            console.error("Statement Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Unable to fetch account statement!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "1000px",
            margin: "40px auto",
            padding: "25px"
        }}>
            <h1>Account Statement</h1>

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

                <button type="submit" disabled={loading}>
                    {loading ? "Loading..." : "View Statement"}
                </button>
            </form>

            {message && <p>{message}</p>}

            {statement.length > 0 && (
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
                                <th>Transaction Reference</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Debit</th>
                                <th>Credit</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {statement.map((item, index) => (
                                <tr key={item.transactionReference || index}>
                                    <td>{item.transactionReference}</td>
                                    <td>{item.transactionType}</td>
                                    <td>₹{item.amount}</td>
                                    <td>₹{item.debit}</td>
                                    <td>₹{item.credit}</td>
                                    <td>{item.description}</td>
                                    <td>{item.status}</td>
                                    <td>
                                        {item.transactionDate
                                            ? new Date(
                                                item.transactionDate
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

export default AccountStatement;