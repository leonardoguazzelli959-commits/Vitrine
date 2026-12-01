import Link from "next/link";

export default function CanceledPage() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <h1 className="text-2xl font-semibold">Pagamento cancelado</h1>
      <p className="mt-2 text-black/60">
        Nada foi cobrado. Seu carrinho continua salvo.
      </p>
      <Link
        href="/carrinho"
        className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
      >
        Voltar ao carrinho
      </Link>
    </div>
  );
}
