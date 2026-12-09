// app/products/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail">
      <Link href="/" className="back-link">← Back to products</Link>

      <div className="detail-hero">
        <div className="detail-art" style={{ backgroundColor: product.accent }}>
          <Image
            src={product.image}
            alt={product.name}
            width={720}
            height={540}
            priority
          />
        </div>

        <div className="detail-info">
          <p className="detail-category">{product.category.toUpperCase()}</p>
          <h1>{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <p className="detail-price">${product.price}</p>
          <p className="detail-desc">{product.description}</p>
          <ul>
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}