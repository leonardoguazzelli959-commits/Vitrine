// Catálogo de produtos.
// Troque por dados reais (CMS, planilha, banco de dados) quando quiser.
// O `priceId` é opcional: se preenchido com um Price ID do Stripe (price_xxx),
// o checkout usa esse preço cadastrado no Stripe. Se deixar em branco,
// o checkout cria o preço dinamicamente a partir de `price` (em centavos).

export type Product = {
  slug: string;
  name: string;
  description: string;
  price: number; // em centavos (BRL). Ex: 9990 = R$ 99,90
  image: string;
  priceId?: string; // price_xxx do Stripe, opcional
};

export const products: Product[] = [
  {
    slug: "camiseta-classica",
    name: "Camiseta Clássica",
    description: "100% algodão, corte reto, caimento confortável para o dia a dia.",
    price: 8990,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  },
  {
    slug: "moletom-oversized",
    name: "Moletom Oversized",
    description: "Moletom flanelado, modelagem ampla, forro felpudo.",
    price: 18990,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
  },
  {
    slug: "bone-aba-curva",
    name: "Boné Aba Curva",
    description: "Boné ajustável, bordado frontal, aba curva estruturada.",
    price: 6990,
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
  },
  {
    slug: "mochila-urbana",
    name: "Mochila Urbana",
    description: "Compartimento para notebook, tecido impermeável, 22L.",
    price: 24990,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatBRL(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
