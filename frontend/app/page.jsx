import Link from "next/link";

const recursos = [
  { href: "/alunos", numero: "01", titulo: "Alunos", descricao: "Consulte estudantes, cursos e situação acadêmica.", cor: "lilac" },
  { href: "/cursos", numero: "02", titulo: "Cursos", descricao: "Visualize as formações e a duração de cada curso.", cor: "mint" },
  { href: "/professores", numero: "03", titulo: "Professores", descricao: "Conheça o corpo docente e suas áreas de atuação.", cor: "peach" }
];

export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">SA</span> Sistema Acadêmico</Link>
        <span className="topbar-note">PROJETO INTEGRADO · AV2</span>
      </header>

      <section className="hero">
        <p className="eyebrow">BACKEND + FRONTEND</p>
        <h1>Conhecimento em <span>movimento.</span></h1>
        <p className="hero-copy">Um espaço simples para consultar alunos, cursos e professores. As informações exibidas são carregadas diretamente da API acadêmica.</p>
        <div className="hero-meta"><span className="status-dot" /> API REST · NODE.JS + EXPRESS</div>
      </section>

      <section className="resource-section">
        <div className="section-heading"><div><p className="eyebrow">NAVEGAÇÃO</p><h2>Explore o sistema</h2></div><span className="muted">03 recursos</span></div>
        <div className="resource-grid">
          {recursos.map((item) => (
            <Link href={item.href} className={`resource-card ${item.cor}`} key={item.href}>
              <span className="resource-number">{item.numero}</span>
              <div><h3>{item.titulo}</h3><p>{item.descricao}</p></div>
              <span className="resource-arrow">↗</span>
              <span className="resource-action">ACESSAR RECURSO</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="footer"><span>SISTEMA ACADÊMICO SIMPLIFICADO</span><span>Dados fornecidos pela API Express</span></footer>
    </main>
  );
}
