import Link from "next/link";

const recursos = [
  {
    href: "/alunos",
    numero: "01",
    titulo: "Alunos",
    descricao: "Consulte estudantes e seus respectivos cursos.",
    cor: "lilac"
  },
  {
    href: "/cursos",
    numero: "02",
    titulo: "Cursos",
    descricao: "Veja a formação, duração e detalhes dos cursos.",
    cor: "mint"
  },
  {
    href: "/professores",
    numero: "03",
    titulo: "Professores",
    descricao: "Conheça o corpo docente e suas áreas de atuação.",
    cor: "peach"
  }
];

export default function Home() {
  return (
    <main>
      <header className="topbar shell">
        <Link className="brand" href="/">
          <span className="brand-mark">SA</span>
          <span>Sistema Acadêmico</span>
        </Link>
        <span className="api-status"><i /> API conectada</span>
      </header>

      <section className="hero shell">
        <div className="eyebrow">PAINEL ACADÊMICO · 2026</div>
        <h1>Informação clara para<br /><em>decisões melhores.</em></h1>
        <p className="hero-copy">Um espaço simples para visualizar alunos, cursos e professores. Todos os dados desta tela vêm da API Express em tempo real.</p>
        <div className="hero-line" />
      </section>

      <section className="resource-section shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">EXPLORE O SISTEMA</div>
            <h2>Escolha um recurso</h2>
          </div>
          <span className="section-note">3 recursos disponíveis</span>
        </div>
        <div className="resource-grid">
          {recursos.map((recurso) => (
            <Link href={recurso.href} className={`resource-card ${recurso.cor}`} key={recurso.href}>
              <span className="card-number">{recurso.numero}</span>
              <div className="card-arrow">↗</div>
              <h3>{recurso.titulo}</h3>
              <p>{recurso.descricao}</p>
              <span className="card-link">Visualizar dados <b>→</b></span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="shell footer">
        <span>Projeto integrado · Node.js + Express · React + Next.js</span>
        <span>Dados em memória para fins didáticos</span>
      </footer>
    </main>
  );
}
