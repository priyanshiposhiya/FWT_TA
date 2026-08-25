function UserProfile({ currentUser, handleLogout }) {

    return (
        <div className="card border-0 shadow-sm">

            <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                    User Profile
                </h3>

                <div className="mb-3">

                    <label className="text-muted">
                        Username
                    </label>

                    <h5>
                        {currentUser}
                    </h5>

                </div>

                <button
                    className="btn btn-outline-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>
    );
}

export default UserProfile;