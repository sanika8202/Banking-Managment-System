import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            const response = await api.post(
                "/users/login",
                formData
            );

            setMessage(
                response.data.message || "Login successful!"
            );

            // Save logged-in user's basic details
            sessionStorage.setItem(
                "user",
                JSON.stringify(response.data)
            );

            navigate("/dashboard");

        } catch (error) {

            console.error("Login Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Login failed! Check your email and password."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <h1>Banking Management System</h1>

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>

            <p>{message}</p>

            <p>
                Don't have an account?{" "}
                <Link to="/register">Register Here</Link>
            </p>

        </div>
    );
}

export default Login;