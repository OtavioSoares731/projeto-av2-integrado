import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Painel acadêmico integrado à API Express"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
