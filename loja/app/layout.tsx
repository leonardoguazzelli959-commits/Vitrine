import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Loja",
  description: "Loja online com pagamento integrado via Stripe.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <CartProvider>
          <Header />
          <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-10">
            {children}
          </main>
          <footer className="border-t border-black/10 py-8 text-center text-sm text-black/50">
            © {new Date().getFullYear()} Loja. Pagamentos processados com segurança via Stripe.
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
