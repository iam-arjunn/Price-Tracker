import Login from "./pages/Login";

function App() {

    const isLoggedIn =
        localStorage.getItem(
            "isLoggedIn"
        );

    if (!isLoggedIn) {
        return <Login />;
    }

    return (
        <div>
            <h1>
                Price Tracker Dashboard
            </h1>

            <button
                onClick={() => {
                    localStorage.removeItem(
                        "isLoggedIn"
                    );

                    window.location.reload();
                }}
            >
                Logout
            </button>
        </div>
    );
}

export default App;