import { useState } from "react";
import api from "../services/api";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    // Handle Form Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            const response = await api.post(
                "/users/register",
                {
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    password: formData.password,
                    phone: formData.phone.trim()
                }
            );

            setMessage(
                response.data.message ||
                "Registration successful!"
            );

            setFormData({
                name: "",
                email: "",
                password: "",
                phone: ""
            });

        } catch (error) {

            console.error("Registration Error:", error);

            if (error.response) {

                console.error(
                    "Backend Error:",
                    error.response.data
                );

                setMessage(
                    error.response.data.message ||
                    error.response.data.error ||
                    `Registration failed! Status: ${error.response.status}`
                );

            } else if (error.request) {

                setMessage(
                    "Backend server se response nahi mila. Check Spring Boot!"
                );

            } else {

                setMessage(error.message);
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "400px",
            margin: "50px auto",
            padding: "25px",
            border: "1px solid #ccc",
            borderRadius: "10px"
        }}>

            <h1>Banking Management System</h1>

            <h2>Register</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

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
                    minLength={8}
                    required
                />

                <br /><br />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit Indian mobile number"
                    required
                />

                <br /><br />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

            </form>

            {message && (
                <p style={{ marginTop: "20px" }}>
                    {message}
                </p>
            )}

        </div>
    );
}

export default Register;