import { useEffect, useState } from "react";

function Login_Demo() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        if (isLoggedIn) {
            console.log("User logged in successfully!");
        }
    }, [isLoggedIn]);

    const handleLogin = () => {
        if (email === "admin@gmail.com" && password === "12345") {
            setIsLoggedIn(true);
        } else {
            alert("Invalid email or password");
        }
    };

    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">

            <div className="card shadow border-0 rounded-4 p-4" style={{ width: "400px" }}>

                <div className="text-center mb-4">
                    <h2 className="fw-bold">Welcome Back 👋</h2>
                    <p className="text-secondary">
                        Login to your account
                    </p>
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label fw-semibold">
                        Email
                    </label>

                    <input
                        type="email"
                        className="form-control form-control-lg"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                {/* Password */}
                <div className="mb-4">
                    <label className="form-label fw-semibold">
                        Password
                    </label>

                    <input
                        type="password"
                        className="form-control form-control-lg"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {/* Login Button */}
                <button
                    className="btn btn-primary btn-lg w-100 rounded-3 fw-semibold"
                    onClick={handleLogin}
                >
                    Login
                </button>

                {/* Success Message */}
                {isLoggedIn && (
                    <div className="alert alert-success text-center mt-4 mb-0">
                        ✓ Login Successful!
                    </div>
                )}

            </div>
        </div>
    );
}

export default Login_Demo;