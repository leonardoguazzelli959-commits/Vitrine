import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

export const runtime = "nodejs";

// Endpoint que o Stripe chama diretamente (servidor-a-servidor) quando
// algo acontece com um pagamento. É aqui que você confirma o pedido,
// baixa estoque, dispara e-mail de confirmação, etc.
//
// Configure em: Stripe Dashboard → Developers → Webhooks
// URL: https://SEU-DOMINIO.vercel.app/api/webhook
// Evento mínimo necessário: checkout.session.completed

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !secret) {
    return NextResponse.json(
      { error: "Webhook não configurado (faltam assinatura ou segredo)." },
      { status: 400 }
    );
  }

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, secret);
  } catch (err: any) {
    console.error("Assinatura de webhook inválida:", err.message);
    return NextResponse.json({ error: "Assinatura inválida." }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      // Pagamento confirmado. Pontos comuns para implementar aqui:
      // - gravar o pedido no seu banco de dados
      // - enviar e-mail de confirmação ao cliente (session.customer_details?.email)
      // - dar baixa em estoque
      // - liberar acesso a conteúdo digital
      console.log("Checkout concluído:", session.id, session.amount_total);
      break;
    }
    case "checkout.session.async_payment_succeeded": {
      // Caso de boleto/Pix que confirma alguns instantes/dias depois.
      const session = event.data.object as Stripe.Checkout.Session;
      console.log("Pagamento assíncrono confirmado:", session.id);
      break;
    }
    case "checkout.session.async_payment_failed": {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log("Pagamento assíncrono falhou:", session.id);
      break;
    }
    default:
      // Outros eventos podem ser ignorados com segurança.
      break;
  }

  return NextResponse.json({ received: true });
}
