import React, { useState } from "react";

function Login() {
  const login = (username, password) => {
    if (username === "admin" && password === "1234") {
      alert("Login Successful");
    } else {
      alert("Invalid Username or Password");
    }
  };
  return (
    <>
      <LoginA login={login} />
    </>
  );
}

function LoginA(props) {
  return (
    <LoginB login={props.login} />
  );
}

function LoginB(props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    props.login(username, password);
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "400px" }}
      >
        <h2 className="text-center text-primary mb-4">
          Login
        </h2>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}



export default Login;
