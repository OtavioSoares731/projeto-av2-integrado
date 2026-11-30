import Link from "next/link";

export function PageChrome({ eyebrow, title, description, children }) {
  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">SA</span> Sistema Acadêmico</Link>
        <Link className="back-link" href="/">← Voltar ao início</Link>
      </header>
      <section className="page-intro">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
      <section className="listing-section">{children}</section>
      <footer className="footer"><span>SISTEMA ACADÊMICO SIMPLIFICADO</span><span>API REST · EXPRESS</span></footer>
    </main>
  );
}

export function LoadingState() {
  return <div className="message-box"><span className="loader" />Consultando a API...</div>;
}

export function ErrorState() {
  return <div className="message-box error-box"><strong>Não foi possível carregar os dados.</strong><span>Confira se o backend está ativo em http://localhost:3001 e tente novamente.</span></div>;
}
