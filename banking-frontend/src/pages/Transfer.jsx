import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Transfer() {
    const [formData, setFormData] = useState({
        senderAccountNumber:
            sessionStorage.getItem("accountNumber") || "",
        receiverAccountNumber: "",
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
                "/transactions/transfer",
                {
                    senderAccountNumber:
                        formData.senderAccountNumber.trim(),

                    receiverAccountNumber:
                        formData.receiverAccountNumber.trim(),

                    amount: Number(formData.amount)
                }
            );

            setMessage(
                response.data.message ||
                "Money transferred successfully!"
            );

            setFormData({
                ...formData,
                receiverAccountNumber: "",
                amount: ""
            });

        } catch (error) {
            console.error("Transfer Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Money transfer failed!"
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
            <h1>Transfer Money</h1>

            <form onSubmit={handleSubmit}>

                <label>Sender Account Number</label>

                <input
                    type="text"
                    name="senderAccountNumber"
                    value={formData.senderAccountNumber}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Receiver Account Number</label>

                <input
                    type="text"
                    name="receiverAccountNumber"
                    placeholder="Enter Receiver Account Number"
                    value={formData.receiverAccountNumber}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Transfer Amount (₹)</label>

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
                    {loading ? "Processing..." : "Transfer Money"}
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

export default Transfer;