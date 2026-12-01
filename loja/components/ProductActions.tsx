"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product, formatBRL } from "@/lib/products";
import { useCart } from "./CartContext";

export default function ProductActions({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const router = useRouter();

  function handleAdd() {
    add(product, qty);
    setAdding(true);
    setTimeout(() => setAdding(false), 1200);
  }

  function handleBuyNow() {
    add(product, qty);
    router.push("/carrinho");
  }

  return (
    <div className="mt-6">
      <p className="text-2xl font-semibold">{formatBRL(product.price)}</p>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex items-center rounded-full border border-black/15">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-10 w-10 text-lg"
            aria-label="Diminuir quantidade"
          >
            –
          </button>
          <span className="w-8 text-center">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="h-10 w-10 text-lg"
            aria-label="Aumentar quantidade"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={handleAdd}
          className="flex-1 rounded-full border border-ink px-6 py-3 text-sm font-medium transition hover:bg-black/5"
        >
          {adding ? "Adicionado ✓" : "Adicionar ao carrinho"}
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          Comprar agora
        </button>
      </div>
    </div>
  );
}
