import { useEffect, useState } from "react";

import { getProducts } from "@jm/api";

const ProjectPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();

        setProducts(data);

        console.log(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadProducts();
  }, []);

  return (
    <main>
      <h1>Projetos</h1>

      <h2>Produtos da API</h2>

      <ul>
        {products.map((product: any) => (
          <li key={product.id}>
            {product.title}
          </li>
        ))}
      </ul>
    </main>
  );
};

export default ProjectPage;