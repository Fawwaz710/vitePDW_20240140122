import { useState } from "react";

import "../styles/login.css";

function LoginPage({ onLogin }) {

  const [fullname, setFullname] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const submitLogin = (e) => {

    e.preventDefault();

    const success =
      onLogin(fullname, password);

    if(!success){

      setError(
        "Fullname atau password salah"
      );

    }
  };

  return (

    <div className="login-container">

      <div className="bg-circle one"></div>
      <div className="bg-circle two"></div>

      <div className="login-card">

        <h1>
          🛍️ Kang Fawwaz Store
        </h1>

        <p>
          Login untuk masuk ke katalog
          produk modern dan trendy.
        </p>

        <form onSubmit={submitLogin}>

          <input
            type="text"
            placeholder="fullname"
            value={fullname}
            onChange={(e)=>
              setFullname(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e)=>
              setPassword(e.target.value)
            }
          />

          {error && (

            <div className="error-box">
              {error}
            </div>

          )}

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>

  );
}

export default LoginPage;