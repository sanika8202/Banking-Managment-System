import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Withdraw() {
    const [formData, setFormData] = useState({
        accountNumber:
            sessionStorage.getItem("accountNumber") || "",
        amount: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const response = await api.post(
                "/transactions/withdraw",
                {
                    accountNumber: formData.accountNumber.trim(),
                    amount: Number(formData.amount)
                }
            );

            setMessage(
                response.data.message ||
                "Money withdrawn successfully!"
            );

            setFormData({
                ...formData,
                amount: ""
            });

        } catch (error) {
            console.error("Withdraw Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Withdrawal failed!"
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
            <h1>Withdraw Money</h1>

            <form onSubmit={handleSubmit}>

                <label>Account Number</label>

                <input
                    type="text"
                    name="accountNumber"
                    placeholder="Enter Account Number"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Amount (₹)</label>

                <input
                    type="number"
                    name="amount"
                    placeholder="Enter Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Processing..." : "Withdraw Money"}
                </button>

            </form>

            {message && <p>{message}</p>}

            <br />

            <Link to="/dashboard">
                Back to Dashboard
            </Link>
        </div>
    );
}

export default Withdraw;