"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { formatBRL } from "@/lib/products";

export default function CartPage() {
  const { items, setQty, remove, totalCents } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Falha ao iniciar checkout.");
      }
      window.location.href = data.url;
    } catch (e: any) {
      setError(e.message ?? "Erro inesperado.");
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-black/60">Seu carrinho está vazio.</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
        >
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-3">
      <div className="md:col-span-2">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight">
          Seu carrinho
        </h1>
        <ul className="divide-y divide-black/10">
          {items.map((item) => (
            <li key={item.slug} className="flex gap-4 py-5">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-black/5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between">
                  <p className="font-medium">{item.name}</p>
                  <p className="font-medium">
                    {formatBRL(item.price * item.qty)}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-black/15">
                    <button
                      onClick={() => setQty(item.slug, item.qty - 1)}
                      className="h-8 w-8"
                    >
                      –
                    </button>
                    <span className="w-8 text-center text-sm">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => setQty(item.slug, item.qty + 1)}
                      className="h-8 w-8"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(item.slug)}
                    className="text-sm text-black/50 underline hover:text-black/80"
                  >
                    remover
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="h-fit rounded-2xl border border-black/10 p-6">
        <h2 className="font-medium">Resumo</h2>
        <div className="mt-4 flex justify-between text-sm">
          <span className="text-black/60">Subtotal</span>
          <span>{formatBRL(totalCents)}</span>
        </div>
        <p className="mt-1 text-xs text-black/50">
          Frete calculado no checkout.
        </p>
        {error && (
          <p className="mt-3 rounded-lg bg-red-50 p-2 text-xs text-red-600">
            {error}
          </p>
        )}
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="mt-5 w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Redirecionando..." : "Finalizar compra"}
        </button>
      </div>
    </div>
  );
}
