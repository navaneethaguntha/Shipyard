// app/components/ProductCard.tsx

import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art" style={{ backgroundColor: product.accent }}>
        {product.badge && <span className="card-badge">{product.badge}</span>}
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 560px) 100vw, 230px"
        />
      </div>
      <div className="card-body">
        <p className="card-category">{product.category.toUpperCase()}</p>
        <h3 className="card-name">{product.name}</h3>
        <p className="card-tagline">{product.tagline}</p>
        <div className="card-footer">
          <span className="card-rating">★★★★★ {product.rating}</span>
          <span className="card-price">${product.price}</span>
          <span className="card-link">View →</span>
        </div>
      </div>
    </Link>
  );
}