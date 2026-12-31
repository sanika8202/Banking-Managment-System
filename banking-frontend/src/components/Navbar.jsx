function Navbar({ user }) {
    return (
        <header className="navbar">

            <div className="navbar-title">
                <h2>Dashboard</h2>
                <p>Banking Management System</p>
            </div>

            <div className="navbar-profile">
                <div className="profile-info">
                    <span>Welcome back,</span>
                    <h3>{user?.name || "User"}</h3>
                </div>
            </div>

        </header>
    );
}

export default Navbar;