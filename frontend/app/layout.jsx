import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Projeto integrado de Backend e Frontend da AV2."
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
