"use client";

import { useEffect, useState } from "react";
import { ErrorState, LoadingState, PageChrome } from "./PageChrome";
import { AlunoCard, CursoCard, ProfessorCard } from "./Cards";

// A URL pode ser alterada no arquivo .env.local sem modificar os componentes.
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function ResourcePage({ type, eyebrow, title, description, resourceLabel }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let componenteAtivo = true;

    // fetch consulta o backend; o JSON recebido é guardado no estado.
    fetch(`${API_URL}/${type}`)
      .then((response) => {
        if (!response.ok) throw new Error("A API respondeu com erro.");
        return response.json();
      })
      .then((dados) => {
        if (componenteAtivo) setItems(dados);
      })
      .catch(() => {
        if (componenteAtivo) setHasError(true);
      })
      .finally(() => {
        if (componenteAtivo) setLoading(false);
      });

    // Evita atualizar o estado se o componente sair da tela durante a requisição.
    return () => { componenteAtivo = false; };
  }, [type]);

  return (
    <PageChrome eyebrow={eyebrow} title={title} description={description}>
      {loading && <LoadingState />}
      {!loading && hasError && <ErrorState />}
      {!loading && !hasError && (
        <>
          <div className="listing-header">
            <div><h2>{resourceLabel}</h2><p>Informações recebidas do servidor Express.</p></div>
            <span className="count">{items.length} registro(s)</span>
          </div>
          {items.length === 0 ? (
            <div className="message-box">Nenhum registro cadastrado na API.</div>
          ) : (
            <div className="data-grid">
              {items.map((item) => {
                if (type === "alunos") return <AlunoCard key={item.id} aluno={item} />;
                if (type === "cursos") return <CursoCard key={item.id} curso={item} />;
                return <ProfessorCard key={item.id} professor={item} />;
              })}
            </div>
          )}
        </>
      )}
    </PageChrome>
  );
}
