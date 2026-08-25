import UserProfile from "./UserProfile";

function Dashboard({ currentUser, handleLogout }) {

    return (
        <div className="min-vh-100 bg-light">

            <nav className="navbar navbar-dark bg-primary shadow-sm">

                <div className="container">

                    <span className="navbar-brand fw-bold">
                        🔐 My Application
                    </span>

                    <button
                        className="btn btn-light"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            <div className="container py-5">

                <h1 className="fw-bold">
                    Dashboard
                </h1>

                <p className="text-muted mb-4">
                    Welcome to your dashboard.
                </p>

                <div className="card border-0 shadow-sm mb-4">

                    <div className="card-body">

                        <h4>
                            Welcome, {currentUser}! 👋
                        </h4>

                        <p className="text-muted mb-0">
                            You have successfully logged in.
                        </p>

                    </div>

                </div>

                {/* Property Drilling */}
                <UserProfile
                    currentUser={currentUser}
                    handleLogout={handleLogout}
                />

            </div>

        </div>
    );
}

export default Dashboard;