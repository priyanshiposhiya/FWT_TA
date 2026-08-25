import { useState } from "react";

function Login({ handleLogin }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (username === "admin" && password === "1234") {


            handleLogin(username);

        } else {
            setError("Invalid username or password");
        }
    };

    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">

            <div
                className="card shadow border-0"
                style={{ width: "400px", borderRadius: "15px" }}
            >

                <div className="card-body p-4">

                    <div className="text-center mb-4">

                        <div
                            className="bg-primary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                            style={{
                                width: "65px",
                                height: "65px",
                                fontSize: "25px"
                            }}
                        >
                            🔐
                        </div>

                        <h2 className="fw-bold">
                            Welcome Back
                        </h2>

                        <p className="text-muted">
                            Login to continue
                        </p>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Username
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) =>
                                    setUsername(e.target.value)
                                }
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                            />

                        </div>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                        >
                            Login
                        </button>

                    </form>

                    {/* <div className="alert alert-info mt-4 mb-0">

                        <strong>Demo Login</strong>

                        <br />

                        Username: admin

                        <br />

                        Password: 1234

                    </div> */}

                </div>
            </div>

        </div>
    );
}

export default Login;