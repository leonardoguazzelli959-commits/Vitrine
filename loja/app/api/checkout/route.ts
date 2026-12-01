import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getProduct } from "@/lib/products";

export const runtime = "nodejs";

type CartInput = { slug: string; qty: number };

export async function POST(req: NextRequest) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        {
          error:
            "STRIPE_SECRET_KEY não configurada no servidor. Defina as variáveis de ambiente antes de aceitar pagamentos.",
        },
        { status: 500 }
      );
    }

    const body = await req.json();
    const cart: CartInput[] = body.items;

    if (!Array.isArray(cart) || cart.length === 0) {
      return NextResponse.json(
        { error: "Carrinho vazio ou inválido." },
        { status: 400 }
      );
    }

    // Preços são resolvidos no SERVIDOR a partir do catálogo —
    // nunca confiamos no valor enviado pelo cliente.
    const line_items = cart.map(({ slug, qty }) => {
      const product = getProduct(slug);
      if (!product) {
        throw new Error(`Produto "${slug}" não encontrado.`);
      }
      const quantity = Math.max(1, Math.min(99, Math.floor(qty)));

      if (product.priceId) {
        return { price: product.priceId, quantity };
      }

      return {
        quantity,
        price_data: {
          currency: "brl",
          unit_amount: product.price,
          product_data: {
            name: product.name,
            images: [product.image],
          },
        },
      };
    });

    const origin =
      req.headers.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      shipping_address_collection: { allowed_countries: ["BR"] },
      // "pix" só funciona em contas Stripe configuradas para o Brasil.
      // Se a sua conta ainda não tiver Pix habilitado, remova "pix" da lista.
      payment_method_types: ["card", "boleto", "pix"],
      phone_number_collection: { enabled: true },
      success_url: `${origin}/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancelado`,
      locale: "pt-BR",
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Erro ao criar sessão de checkout:", err);
    return NextResponse.json(
      { error: err.message ?? "Erro ao iniciar pagamento." },
      { status: 500 }
    );
  }
}
