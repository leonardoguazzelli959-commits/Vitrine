import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;

if (!key) {
  // Não derruba o build, mas falha alto se tentarem usar sem configurar.
  console.warn(
    "STRIPE_SECRET_KEY não definida. Configure as variáveis de ambiente antes de aceitar pagamentos."
  );
}

export const stripe = new Stripe(key ?? "sk_test_placeholder", {
  apiVersion: "2024-06-20",
});
