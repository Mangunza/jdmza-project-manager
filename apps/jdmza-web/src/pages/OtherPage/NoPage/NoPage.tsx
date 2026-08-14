import { useNavigate } from "react-router-dom";

function NoPage() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h1>404</h1>
            <h2>Page Not found</h2>
            {/* <p>You don't have permission to access this page.</p> */}
            <button onClick={() => navigate("/")}>
                Go to Home
            </button>
        </div>
    )
}

export default NoPage;