import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";

const features = [
  { title: "Instant transfers", text: "Send money in seconds with fewer taps." },
  { title: "Real-time alerts", text: "Stay updated on every debit and credit." },
  { title: "Bank-grade security", text: "Extra protection for login and payments." },
];

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => username.trim() && password.trim(), [username, password]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!canSubmit) {
      setError("Enter your username and password to continue.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      localStorage.removeItem("pinVerified");

      const res = await fetch("http://localhost:4000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Login failed. Please check your details.");
        return;
      }

      localStorage.setItem("token", data.token || "demo-token");
      localStorage.setItem("rememberMe", rememberMe ? "true" : "false");
      navigate("/verify-pin");
    } catch (err) {
      console.error(err);
      setError("Unable to reach the server. Make sure your backend is running on port 4000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="loginPage">
      <div className="loginGlow loginGlow--one" />
      <div className="loginGlow loginGlow--two" />

      <section className="loginShowcase">
        <div className="loginShowcase__brand">
          <div className="logoMark">A</div>
          <div>
            <p className="brandKicker">AliBank Digital</p>
            <h1>Modern banking with a smoother everyday flow.</h1>
          </div>
        </div>

        <p className="loginShowcase__text">
          Move money, review activity, manage cards and monitor your account from one refined banking dashboard.
        </p>

        <div className="featureList">
          {features.map((feature, index) => (
            <article className="featureCard" key={feature.title} style={{ animationDelay: `${index * 120}ms` }}>
              <div className="featureCard__icon">✦</div>
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="loginPanel">
        <div className="loginCard">
          <div className="loginCard__header">
            <p className="eyebrowText">Welcome back</p>
            <h2>Sign in to continue</h2>
            <span>Use your AliBank username and password to access your account.</span>
          </div>

          <form className="loginForm" onSubmit={handleLogin}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />

            <label htmlFor="password">Password</label>
            <div className="passwordField">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="passwordToggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="loginOptions">
              <label className="checkOption">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <Link to="/" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </Link>
            </div>

            {error ? <div className="loginError">{error}</div> : null}

            <button type="submit" className="loginButton" disabled={!canSubmit || loading}>
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="loginFooter">
            <div>
              <strong>Need a quick test?</strong>
              <p>After login, enter PIN <b>1234</b> to open the dashboard.</p>
            </div>
            <div className="loginFooter__badges">
              <span>Secure</span>
              <span>Responsive</span>
              <span>Fast</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
