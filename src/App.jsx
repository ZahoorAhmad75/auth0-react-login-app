import { useAuth0 } from "@auth0/auth0-react";
import "./App.css";

function App() {
  const { loginWithRedirect } = useAuth0();

  const handleSignup = () =>
    loginWithRedirect({
      authorizationParams: { screen_hint: "signup" },
    });

  const handleLogin = () => loginWithRedirect();

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Welcome</h1>
        <p className="subtitle">Please sign up or log in to continue</p>

        <div className="buttons">
          <button className="btn btn-login" onClick={handleLogin}>
            Login
          </button>
          <button className="btn btn-signup" onClick={handleSignup}>
            Signup
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;