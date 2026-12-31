import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

function Dashboard() {

    const user = JSON.parse(
        sessionStorage.getItem("user") || "null"
    );

    const services = [
        {
            title: "Create Account",
            description: "Open your new bank account.",
            icon: "🏦",
            link: "/create-account"
        },
        {
            title: "Check Balance",
            description: "View your available balance.",
            icon: "💰",
            link: "/balance"
        },
        {
            title: "Deposit Money",
            description: "Add money to your account.",
            icon: "📥",
            link: "/deposit"
        },
        {
            title: "Withdraw Money",
            description: "Withdraw money easily.",
            icon: "📤",
            link: "/withdraw"
        },
        {
            title: "Transfer Money",
            description: "Send money to another account.",
            icon: "🔄",
            link: "/transfer"
        },
        {
            title: "Transaction History",
            description: "View all your transactions.",
            icon: "📋",
            link: "/transactions"
        },
        {
            title: "Account Statement",
            description: "View your account statement.",
            icon: "📄",
            link: "/statement"
        }
    ];

    return (
        <div className="dashboard-layout">

            <Sidebar />

            <main className="dashboard-main">

                <Navbar user={user} />

                <section className="welcome-section">
                    <h1>
                        Welcome back, {user?.name || "User"}!
                    </h1>

                    <p>
                        Manage your banking activities from one place.
                    </p>
                </section>

                <section className="dashboard-info">
                    <div className="info-card">
                        <span>🏦</span>
                        <div>
                            <h3>Banking Services</h3>
                            <p>Manage your bank account</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <span>🔒</span>
                        <div>
                            <h3>Easy Banking</h3>
                            <p>Simple account management</p>
                        </div>
                    </div>
                </section>

                <h2 className="section-title">
                    Banking Services
                </h2>

                <section className="services-grid">

                    {services.map((service, index) => (
                        <Link
                            to={service.link}
                            className="service-card"
                            key={index}
                        >
                            <div className="service-icon">
                                {service.icon}
                            </div>

                            <h3>{service.title}</h3>

                            <p>{service.description}</p>

                            <span className="service-arrow">
                                Open Service →
                            </span>
                        </Link>
                    ))}

                </section>

            </main>
        </div>
    );
}

export default Dashboard;