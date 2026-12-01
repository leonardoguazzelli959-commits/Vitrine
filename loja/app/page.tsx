import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          Nova coleção
        </h1>
        <p className="mt-2 max-w-xl text-black/60">
          Produtos selecionados, entrega para todo o Brasil, pagamento seguro
          via cartão, Pix ou boleto.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
