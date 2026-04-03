import LoginCard from "../components/LoginCard";

function Login() {
    return (
        <div style={{ background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", minHeight: "100vh" }}>
            <div className="container login-container valign-wrapper">
                <LoginCard />
            </div>
        </div>
    )
}

export default Login;