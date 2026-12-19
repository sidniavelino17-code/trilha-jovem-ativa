import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { activities, searchActivities, metadata } from "@/lib/catalog";
import { ActivityCard, EmptyState, BackLink } from "@/components/app/shell";

export const Route = createFileRoute("/dinamicas")({
  validateSearch: (search: Record<string, unknown>): { q?: string } =>
    typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {},
  head: () => metadata("Dinâmicas", "Explore o acervo de atividades e quebra-gelos para encontros de jovens."),
  component: DynamicsPage,
});

function DynamicsPage() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const found = searchActivities(q);
  function setQuery(value: string) {
    void navigate({ to: ".", search: value ? { q: value } : {}, replace: true, resetScroll: false });
  }

  return (
    <>
      <BackLink />
      <div className="page-heading">
        <span className="eyebrow">ACERVO DE ATIVIDADES</span>
        <h1>Dinâmicas</h1>
        <p>Encontre quebra-gelos e atividades para o seu próximo encontro.</p>
      </div>
      <div className="search-field">
        <Search size={19} aria-hidden="true" />
        <input
          type="search"
          aria-label="Buscar dinâmica"
          placeholder="Buscar pelo nome ou categoria..."
          value={q}
          onChange={(event) => setQuery(event.target.value)}
        />
        {q && <button aria-label="Limpar busca" onClick={() => setQuery("")}><X size={17} /></button>}
      </div>
      <div className="section-heading">
        <h2>{q.trim() ? "RESULTADOS DA BUSCA" : "TODAS AS DINÂMICAS"}</h2>
        <span>{found.length} de {activities.length}</span>
      </div>
      {found.length ? (
        <div className="activity-list">{found.map((item) => <ActivityCard item={item} key={item.id} />)}</div>
      ) : (
        <EmptyState clear={() => setQuery("")} />
      )}
    </>
  );
}
