import type { User } from "@jm/types";

interface LoginFormProps {
  onLogin: (role: User["role"]) => void;
}

function LoginForm({ onLogin }: LoginFormProps) {
  function handleSubmit() {
    onLogin("admin");
  }

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      handleSubmit();
    }}>
      <button type="submit">
        Entrar
      </button>
    </form>
  );
}

export default LoginForm;