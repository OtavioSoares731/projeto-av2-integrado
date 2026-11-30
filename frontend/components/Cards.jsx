export function AlunoCard({ aluno }) {
  return (
    <article className="data-card data-card-lilac">
      <div className="avatar">{aluno.nome.charAt(0)}</div>
      <div className="data-card-content">
        <span className="data-id">ID {String(aluno.id).padStart(2, "0")}</span>
        <h3>{aluno.nome}</h3>
        <p>{aluno.curso}</p>
      </div>
      <span className="card-chevron">↗</span>
    </article>
  );
}

export function CursoCard({ curso }) {
  return (
    <article className="data-card data-card-mint">
      <div className="icon-badge">⌁</div>
      <div className="data-card-content">
        <span className="data-id">CURSO {String(curso.id).padStart(2, "0")}</span>
        <h3>{curso.nome}</h3>
        <p>Duração: <strong>{curso.duracao}</strong></p>
      </div>
      <span className="card-chevron">↗</span>
    </article>
  );
}

export function ProfessorCard({ professor }) {
  return (
    <article className="data-card data-card-peach">
      <div className="avatar avatar-peach">{professor.nome.charAt(0)}</div>
      <div className="data-card-content">
        <span className="data-id">DOCENTE {String(professor.id).padStart(2, "0")}</span>
        <h3>{professor.nome}</h3>
        <p>{professor.area}</p>
      </div>
      <span className="card-chevron">↗</span>
    </article>
  );
}
