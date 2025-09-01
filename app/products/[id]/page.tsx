import { Product } from "@/app/types/product";
import Image from "next/image";
// import { Product } from "../../../types/product";

interface ProductDetailProps {
  params: { id: string };
}

export default async function ProductDetail({ params }: ProductDetailProps) {
  // Fetch single product from API
  const res = await fetch(`https://fakestoreapi.com/products/${params.id}`, { cache: "no-store" });
  
  if (!res.ok) {
    return <h1>Product Not Found</h1>;
  }

  const product: Product = await res.json();

  return (
    <div>
      <h1>{product.title}</h1>
      
      {/* ✅ Optimized Image */}
      <Image 
        src={product.image} 
        alt={product.title} 
        width={300} 
        height={300} 
        priority  // ensures faster LCP for above-the-fold content
      />

      <p><b>Price:</b> ${product.price}</p>
      <p><b>Category:</b> {product.category}</p>
      <p>{product.description}</p>
    </div>
  );
}
