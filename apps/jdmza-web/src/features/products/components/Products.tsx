import { useEffect, useState } from "react";
import ErrorToast from "../../../components/ErrorToast";
import { PRODUCT_URL } from "@jm/api";

interface Product {
    id: number;
    title: string;
    price: number;
}

export default function Products() {

    const [products, setProducts] = useState<Product[]>([]);

    const [message, setMessage] = useState("");

    const [displayError, setDisplayError] = useState(false);

    useEffect(() => {
        getProductList();
    }, []);

    function handleCloseToast() {
        setMessage("");
        setDisplayError(false);
    }

    async function getProductList() {
        try {

            const response = await fetch(PRODUCT_URL);

            const data = await response.json();

            setProducts(data.products);

        } catch (error) {

            if (error instanceof Error) {
                setMessage(error.message);
            } else {
                setMessage("Erro desconhecido.");
            }

            setDisplayError(true);
        }
    }

    function getPrice(price: number) {
        alert(`Este produto custa ${price} Kz`);
    }

    return (
        <>
            <h2>Galeria de Produtos</h2>

            {displayError && (
                <ErrorToast
                    message={message}
                    onClose={handleCloseToast}
                />
            )}

            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.title}</h3>

                    <button
                        onClick={() => getPrice(product.price)}
                    >
                        View Price
                    </button>
                </div>
            ))}
        </>
    );
}