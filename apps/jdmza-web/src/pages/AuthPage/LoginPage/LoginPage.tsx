import { useNavigate } from "react-router-dom";
import LoginForm from "../../../features/auth/components/LoginForm";
import useAuth from "../../../components/auth/userAuth";

import type { User } from "@jm/types";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleLogin(role: User["role"]): void {
    const user: User = {
      id: 1,
      name: "Johnny",
      email: "johnny@example.com",
      role,
    };

    login(user);

    navigate("/");
  }

  return (
    <div>
      <LoginForm onLogin={handleLogin} />
    </div>
  );
}

export default Login;