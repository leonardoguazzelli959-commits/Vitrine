# Loja — Next.js + Stripe + Vercel

Loja completa: catálogo, página de produto, carrinho persistente, checkout
com cartão/boleto/Pix via **Stripe Checkout**, páginas de sucesso/cancelamento
e webhook para confirmar pedidos.

## 1. Rodar localmente

```bash
npm install
cp .env.example .env.local
# edite .env.local com sua STRIPE_SECRET_KEY
npm run dev
```

Abra http://localhost:3000.

## 2. Conta Stripe

1. Crie uma conta em https://dashboard.stripe.com (gratuita; cobram só uma
   taxa por transação aprovada — sem mensalidade).
2. Em **Developers → API keys**, copie a **Secret key** (`sk_test_...` em
   modo teste) e coloque em `STRIPE_SECRET_KEY`.
3. Para aceitar Pix, confirme em **Settings → Payment methods** que o Pix
   está habilitado para sua conta (disponível para contas brasileiras).
4. Para testar pagamentos com cartão em modo teste, use o cartão
   `4242 4242 4242 4242`, qualquer data futura e qualquer CVC.

## 3. Webhook (confirma o pagamento no seu servidor)

Em produção:
1. Stripe Dashboard → **Developers → Webhooks → Add endpoint**.
2. URL: `https://SEU-DOMINIO.vercel.app/api/webhook`
3. Evento: `checkout.session.completed` (adicione também
   `checkout.session.async_payment_succeeded` e `...async_payment_failed`
   se for aceitar boleto/Pix).
4. Copie o **Signing secret** (`whsec_...`) para `STRIPE_WEBHOOK_SECRET`.

Em desenvolvimento local, use a Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/webhook
```

É no handler `app/api/webhook/route.ts` que você gancha e-mail de
confirmação, baixa de estoque, liberação de acesso, gravação em banco, etc.
Os comentários no arquivo mostram onde.

## 4. Deploy na Vercel

```bash
npm install -g vercel   # se ainda não tiver
vercel
```

Ou pelo painel da Vercel: "Add New Project" → importe esta pasta/repositório.

Depois do deploy, configure as variáveis de ambiente em
**Project Settings → Environment Variables**:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_SITE_URL` (a URL final, ex: `https://sua-loja.vercel.app`)

Refaça o deploy (`vercel --prod`) depois de adicionar as variáveis.

## 5. Trocar o catálogo

Edite `lib/products.ts`. Cada produto tem `name`, `description`, `price`
(em centavos) e `image`. Se preferir gerenciar preços no próprio Stripe
(Dashboard → Product catalog), crie o produto lá e cole o `price_id`
gerado no campo `priceId` — o checkout passa a usar esse preço fixo em vez
de montar um dinamicamente.

## 6. Ir para produção de verdade

- Troque `sk_test_...` por `sk_live_...` quando quiser receber pagamentos reais.
- Ative sua conta Stripe completamente (dados bancários, CNPJ/CPF, etc.) em
  Settings → Account — sem isso o Stripe não repassa o dinheiro.
- Configure o domínio próprio em Vercel → Settings → Domains.
- Ajuste política de frete, prazos e textos legais (política de troca,
  termos de uso) conforme sua operação — não estão incluídos aqui.

## Estrutura

```
app/
  page.tsx                 → home / catálogo
  produto/[slug]/page.tsx  → página de produto
  carrinho/page.tsx        → carrinho + botão de checkout
  sucesso/page.tsx         → pós-pagamento
  cancelado/page.tsx       → checkout cancelado
  api/checkout/route.ts    → cria a sessão de pagamento no Stripe
  api/webhook/route.ts     → recebe confirmação de pagamento do Stripe
components/
  CartContext.tsx          → estado do carrinho (localStorage)
  Header.tsx, ProductCard.tsx, ProductActions.tsx
lib/
  products.ts              → catálogo (edite aqui)
  stripe.ts                → cliente Stripe do servidor
```
