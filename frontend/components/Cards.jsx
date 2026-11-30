// Componentes de apresentação: cada card recebe um objeto vindo da API.
export function AlunoCard({ aluno }) {
  return (
    <article className="data-card data-card-lilac">
      <div className="avatar">{aluno.nome?.charAt(0)?.toUpperCase() || "A"}</div>
      <div className="data-card-content">
        <span className="data-id">ALUNO · ID {aluno.id}</span>
        <h3>{aluno.nome}</h3>
        <p>{aluno.curso}</p>
        <p>Semestre: <strong>{aluno.semestre}º</strong></p>
        <span className={`state-pill ${aluno.ativo ? "is-active" : "is-inactive"}`}>{aluno.ativo ? "Ativo" : "Inativo"}</span>
      </div>
    </article>
  );
}

export function CursoCard({ curso }) {
  return (
    <article className="data-card data-card-mint">
      <div className="icon-badge">⌁</div>
      <div className="data-card-content">
        <span className="data-id">CURSO · ID {curso.id}</span>
        <h3>{curso.nome}</h3>
        <p>Duração: <strong>{curso.duracao}</strong></p>
      </div>
    </article>
  );
}

export function ProfessorCard({ professor }) {
  return (
    <article className="data-card data-card-peach">
      <div className="avatar avatar-peach">{professor.nome?.charAt(0)?.toUpperCase() || "P"}</div>
      <div className="data-card-content">
        <span className="data-id">DOCENTE · ID {professor.id}</span>
        <h3>{professor.nome}</h3>
        <p>{professor.area}</p>
      </div>
    </article>
  );
}
