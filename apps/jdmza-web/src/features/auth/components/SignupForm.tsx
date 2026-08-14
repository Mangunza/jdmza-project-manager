import type { FormEvent } from "react";
import "./styles/signupform.module.css";
import { Link } from "react-router-dom";

interface UserData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupFormProps {
  onSignup: (userData: UserData) => void;
}

function SignupForm({ onSignup }: SignupFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const form = event.currentTarget;

    const formData = new FormData(form);

    const userData: UserData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      confirmPassword: formData.get("confirmPassword") as string,
    };

    onSignup(userData);
  }

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2 className="signup-title">Criar Conta</h2>

        <div className="form-group">
          <label htmlFor="name">Nome Completo</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Digite o seu nome"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Digite o seu email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Palavra-passe</label>

          <input
            type="password"
            id="password"
            name="password"
            placeholder="Digite a palavra-passe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirmar Palavra-passe</label>

          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirme a palavra-passe"
            required
          />
        </div>

        <button type="submit" className="signup-btn">
          Criar Conta
        </button>

        <p className="signup-footer">
          Já possui uma conta?
          <Link to="/login">Entrar</Link>
        </p>
      </form>
    </div>
  );
}

export default SignupForm;
