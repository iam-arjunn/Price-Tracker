import { useState } from "react";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (
            username === "Arjun" &&
            password === "Ares2009@007"
        ) {
            localStorage.setItem(
                "isLoggedIn",
                "true"
            );

            window.location.reload();
        } else {
            alert("Invalid Credentials");
        }
    };

    return (
        <div className="login-container">
            <form
                className="login-form"
                onSubmit={handleLogin}
            >
                <h2>Price Tracker</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) =>
                        setUsername(
                            e.target.value
                        )
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                />

                <button type="submit">
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;