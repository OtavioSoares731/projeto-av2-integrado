"use client";

import { useEffect, useState } from "react";
import { ErrorState, LoadingState, PageChrome } from "./PageChrome";
import { AlunoCard, CursoCard, ProfessorCard } from "./Cards";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function ResourcePage({ type, eyebrow, title, description, resourceLabel }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/${type}`)
      .then((response) => {
        if (!response.ok) throw new Error("Falha ao consultar a API");
        return response.json();
      })
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        if (active) setHasError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [type]);

  return (
    <PageChrome eyebrow={eyebrow} title={title} description={description}>
      {loading && <LoadingState />}
      {!loading && hasError && <ErrorState />}
      {!loading && !hasError && (
        <>
          <div className="listing-header">
            <h2>{resourceLabel}</h2>
            <span className="count">{items.length} registros encontrados</span>
          </div>
          <div className="data-grid">
            {items.map((item) => {
              if (type === "alunos") return <AlunoCard key={item.id} aluno={item} />;
              if (type === "cursos") return <CursoCard key={item.id} curso={item} />;
              return <ProfessorCard key={item.id} professor={item} />;
            })}
          </div>
        </>
      )}
    </PageChrome>
  );
}
