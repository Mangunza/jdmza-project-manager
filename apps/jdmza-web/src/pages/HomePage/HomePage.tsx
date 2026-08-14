import {
  Button,
  Card,
  UserProfile,
} from "@jm/ui";

import useLocalStorage from "../../shared/hooks/useLocalStorage";

const Home = () => {
  const [theme, setTheme] = useLocalStorage<string>({
    key: "theme",
    initialValue: "light",
  });

  const handleFollow = (): void => {
    console.log("Follow");
  };

  return (
    <div>
      <h1>Bem-vindo ao Jdmza Tech</h1>

      <Card>
        <p>
          Sistema de Gestão de Project Manager — Tema atual:{" "}
          <strong>{theme}</strong>
        </p>

        <div>
          <Button
            type="button"
            onClick={() => setTheme("dark")}
          >
            Dark Theme
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => setTheme("light")}
          >
            Light Theme
          </Button>
        </div>
      </Card>

      <UserProfile
        name="Johnny Durão"
        profession="Frontend Developer"
        onFollow={handleFollow}
      />
    </div>
  );
};

export default Home;