
function Login() {
  return (
    <div className="login-page">
      <div className="login-card">

        <div className="user-icon">
          <svg viewBox="0 0 24 24" width="38" height="38"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
          </svg>
        </div>

        <h1>Welcome Back</h1>
        <p className="login-subtitle">
          Login to your account
        </p>

        <form>
          <div className="login-input">
            <span>✉</span>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="login-input">
            <span>♙</span>
            <input type="password" placeholder="Enter your password" />
          </div>

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <p className="signup-text">
          Don't have an account? <a href="#">Sign Up</a>
        </p>

      </div>
    </div>
  );
}

export default Login;
