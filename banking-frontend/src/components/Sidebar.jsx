import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

function Sidebar() {
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = () => {
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("accountNumber");
        navigate("/login");
    };

    const menuItems = [
        { name: "Dashboard", path: "/dashboard", icon: "🏠" },
        { name: "Create Account", path: "/create-account", icon: "🏦" },
        { name: "Check Balance", path: "/balance", icon: "💰" },
        { name: "Deposit Money", path: "/deposit", icon: "📥" },
        { name: "Withdraw Money", path: "/withdraw", icon: "📤" },
        { name: "Transfer Money", path: "/transfer", icon: "🔄" },
        { name: "Transaction History", path: "/transactions", icon: "📋" },
        { name: "Account Statement", path: "/statement", icon: "📄" }
    ];

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

            <div className="sidebar-top">
                <h2>{collapsed ? "SB" : "SANIKA BANK"}</h2>

                <button
                    className="sidebar-toggle"
                    onClick={() => setCollapsed(!collapsed)}
                    title="Toggle Sidebar"
                >
                    {collapsed ? "☰" : "✕"}
                </button>
            </div>

            {!collapsed && (
                <p className="sidebar-heading">MAIN MENU</p>
            )}

            <nav className="sidebar-links">
                {menuItems.map((item) => (
                    <NavLink
                        to={item.path}
                        key={item.path}
                        title={collapsed ? item.name : ""}
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        <span className="menu-icon">{item.icon}</span>

                        {!collapsed && (
                            <span>{item.name}</span>
                        )}
                    </NavLink>
                ))}
            </nav>

            <button
                className="logout-button"
                onClick={handleLogout}
                title={collapsed ? "Logout" : ""}
            >
                <span>↪</span>
                {!collapsed && "Logout"}
            </button>

        </aside>
    );
}

export default Sidebar;