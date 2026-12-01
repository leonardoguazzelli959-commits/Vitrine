import Link from "next/link";
import Image from "next/image";
import { Product, formatBRL } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produto/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden bg-black/5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium">{product.name}</h3>
        <p className="mt-1 text-sm text-black/60">
          {formatBRL(product.price)}
        </p>
      </div>
    </Link>
  );
}
