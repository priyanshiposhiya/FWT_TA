import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

function AppContent() {

    const [currentUser, setCurrentUser] = useState(null);

    const handleLogin = (user) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };

    return (
        <>
            {currentUser ? (
                <Dashboard
                    currentUser={currentUser}
                    handleLogout={handleLogout}
                />
            ) : (
                <Login handleLogin={handleLogin} />
            )}
        </>
    );
}

export default AppContent;