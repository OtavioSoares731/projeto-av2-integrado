import Link from "next/link";

export function PageChrome({ eyebrow, title, description, children }) {
  return (
    <main>
      <header className="topbar shell">
        <Link className="brand" href="/">
          <span className="brand-mark">SA</span>
          <span>Sistema Acadêmico</span>
        </Link>
        <Link className="back-link" href="/">← Início</Link>
      </header>
      <section className="page-intro shell">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
      <section className="listing-section shell">{children}</section>
    </main>
  );
}

export function LoadingState() {
  return <div className="message-box"><span className="loader" />Buscando dados na API...</div>;
}

export function ErrorState() {
  return <div className="message-box error-box">Não foi possível acessar a API. Confirme se o backend está executando na porta 3001.</div>;
}
