
const Login = () => {

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(e);

        // console.log("Email:", emailRef.current.value)
        // console.log("Password:", passwordRef.current.value)
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Login</h2>
                <p className="login-subtitle">Welcome back! Please login.</p>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"

                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"

                    />
                </div>

                <button type="submit" className="login-btn">
                    Login
                </button>
            </form>
        </div>
    )
}

export default Login