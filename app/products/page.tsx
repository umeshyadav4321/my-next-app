import Link from "next/link";
import { Product } from "../types/product";
// import { Product } from "../../types/product";

export default async function Products() {
  // Fetch product list from API
  const res = await fetch("https://fakestoreapi.com/products");
  const products: Product[] = await res.json();

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "1rem" }}>
            <Link href={`/products/${p.id}`}>
              {p.title} - ${p.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
