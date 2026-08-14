import { useNavigate } from "react-router-dom";
import SignupForm from "../../../features/auth/components/SignupForm";

interface UserData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

function SignUp() {
    const navigate = useNavigate();

    function handleSignup(userData: UserData): void {
        console.log("Dados do utilizador:", userData);

        /*
          Aqui futuramente:
          - chamar API Laravel
          - criar utilizador
          - validar email
          - guardar token JWT
        */

        navigate("/login");
    }

    return (
        <div>
            <SignupForm onSignup={handleSignup} />
        </div>
    );
}

export default SignUp;