const NotFound = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1>404</h1>

      <h2>Página não encontrada</h2>

      <p>
        A página que procuras não existe ou foi removida.
      </p>

      <a href="/">
        Voltar para a página inicial
      </a>
    </main>
  );
};

export default NotFound;