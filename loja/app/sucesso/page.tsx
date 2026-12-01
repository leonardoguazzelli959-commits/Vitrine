"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/components/CartContext";

export default function SuccessPage() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const { clear } = useCart();

  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
        ✓
      </div>
      <h1 className="text-2xl font-semibold">Pagamento confirmado!</h1>
      <p className="mt-2 text-black/60">
        Obrigado pela compra. Você receberá um e-mail com os detalhes do
        pedido.
      </p>
      {sessionId && (
        <p className="mt-4 text-xs text-black/40">
          Referência: {sessionId}
        </p>
      )}
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
      >
        Voltar à loja
      </Link>
    </div>
  );
}
