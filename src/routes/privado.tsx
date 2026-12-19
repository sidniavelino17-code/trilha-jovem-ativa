import { createFileRoute } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { metadata } from "@/lib/catalog";
import { PrivateAccess } from "@/components/app/private-access";

export const Route = createFileRoute("/privado")({
  head: () => metadata("Área privada", "Conteúdo exclusivo com acesso autorizado pelo administrador."),
  component: PrivatePage,
});

function PrivatePage() {
  return <>
    <div className="page-heading">
      <span className="eyebrow">CONTEÚDO RESTRITO</span>
      <h1><LockKeyhole size={25} aria-hidden="true" /> Área privada</h1>
      <p>Um espaço separado do acervo público, com acesso controlado.</p>
    </div>
    <PrivateAccess />
  </>;
}
