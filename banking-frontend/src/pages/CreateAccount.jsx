import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function CreateAccount() {
    const navigate = useNavigate();

    const [accountType, setAccountType] = useState("SAVINGS");
    const [message, setMessage] = useState("");
    const [accountDetails, setAccountDetails] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const user = JSON.parse(
            sessionStorage.getItem("user") || "null"
        );

        if (!user) {
            navigate("/login");
            return;
        }

        setLoading(true);
        setMessage("");
        setAccountDetails(null);

        try {
            const response = await api.post(
                "/accounts/create",
                {
                    userId: user.id,
                    accountType: accountType
                }
            );

            setAccountDetails(response.data);

            if (response.data.accountNumber) {
                sessionStorage.setItem(
                    "accountNumber",
                    response.data.accountNumber
                );
            }

            setMessage("Bank account created successfully!");

        } catch (error) {
            console.error("Account Creation Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Account creation failed!"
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
            <h1>Create Bank Account</h1>

            <form onSubmit={handleSubmit}>
                <label>Choose Account Type:</label>

                <br /><br />

                <select
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                >
                    <option value="SAVINGS">Savings Account</option>
                    <option value="CURRENT">Current Account</option>
                </select>

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Account"}
                </button>
            </form>

            {message && <p>{message}</p>}

            {accountDetails && (
                <div>
                    <h3>Account Details</h3>
                    <p>
                        Account Number: {accountDetails.accountNumber}
                    </p>
                    <p>
                        Account Type: {accountDetails.accountType}
                    </p>
                    <p>
                        Balance: ₹{accountDetails.balance}
                    </p>
                    <p>
                        Status: {accountDetails.status}
                    </p>
                </div>
            )}

            <br />

            <Link to="/dashboard">Back to Dashboard</Link>
        </div>
    );
}

export default CreateAccount;