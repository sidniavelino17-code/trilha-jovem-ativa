import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, CheckCircle2, Heart, Sparkles, Target } from "lucide-react";
import { metadata } from "@/lib/catalog";
import { dailyChallenges, getDailyChallenge, getLocalDayKey } from "@/lib/daily-challenge";
import { supabase } from "@/integrations/supabase/client";
import { recordMemberActivity } from "@/lib/member-activity";

const STORAGE_KEY = "trilha-jovem:desafio-do-dia:v1";

export const Route = createFileRoute("/desafio-do-dia")({
  head: () => metadata("Desafio do dia", "Uma reflexão bíblica e uma atitude prática para viver a fé no cotidiano."),
  component: DailyChallengePage,
});

function DailyChallengePage() {
  const [dayKey, setDayKey] = useState("");
  const [completed, setCompleted] = useState(false);
  const today = dayKey ? new Date(`${dayKey}T12:00:00`) : new Date();
  const challengeOverrides = useQuery({ queryKey: ["daily-challenge-overrides"], queryFn: async () => {
    const { data, error } = await supabase.from("daily_challenge_overrides").select("challenge_id,title,theme,verse,reflection,action,prayer");
    if (error) return [];
    return data ?? [];
  }});
  const challenge = useMemo(() => {
    const base = getDailyChallenge(today);
    const start = new Date(today.getFullYear(), 0, 0);
    const day = Math.floor((today.getTime() - start.getTime()) / 86400000);
    const challengeId = ((day - 1) % dailyChallenges.length) + 1;
    const override = challengeOverrides.data?.find(item => item.challenge_id === challengeId);
    return override ? { ...base, ...override } : base;
  }, [today, challengeOverrides.data]);

  useEffect(() => {
    const key = getLocalDayKey(new Date());
    setDayKey(key);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      setCompleted(Array.isArray(saved) && saved.includes(key));
    } catch {
      setCompleted(false);
    }
  }, []);

  function toggleCompleted() {
    if (!dayKey) return;
    const next = !completed;
    setCompleted(next);
    if (next) void recordMemberActivity("daily_challenge_completed", dayKey);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      const days = Array.isArray(saved) ? saved.filter((item): item is string => typeof item === "string") : [];
      const updated = next ? [...new Set([...days, dayKey])] : days.filter((item) => item !== dayKey);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // A conclusão continua visível nesta sessão se o armazenamento estiver indisponível.
    }
  }

  return (
    <>
      <Link to="/inicio" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Voltar ao início</Link>
      <div className="daily-hero">
        <span className="daily-hero-icon"><Sparkles size={25} aria-hidden="true" /></span>
        <span className="eyebrow">UM PASSO DE CADA VEZ</span>
        <h1>Desafio do dia</h1>
        <p>Uma palavra para refletir. Uma atitude para colocar em prática.</p>
      </div>
      <section className="daily-card">
        <div className="daily-card-top"><span className="daily-theme">{challenge.theme}</span><span className="daily-date">{dayKey ? new Date(`${dayKey}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "long" }) : "Hoje"}</span></div>
        <h2>{challenge.title}</h2>
        <div className="daily-section"><span className="daily-section-icon"><BookOpen size={17} /></span><div><strong>Leia e medite</strong><p>{challenge.verse}</p></div></div>
        <div className="daily-reflection"><strong>Para refletir</strong><p>{challenge.reflection}</p></div>
        <div className="daily-section"><span className="daily-section-icon"><Target size={17} /></span><div><strong>Sua missão de hoje</strong><p>{challenge.action}</p></div></div>
        <div className="daily-section"><span className="daily-section-icon"><Heart size={17} /></span><div><strong>Momento de oração</strong><p>{challenge.prayer}</p></div></div>
        <button type="button" className={`primary-button daily-complete ${completed ? "is-complete" : ""}`} onClick={toggleCompleted} disabled={!dayKey}>
          <CheckCircle2 size={18} aria-hidden="true" /> {completed ? "Desafio concluído hoje" : "Marcar desafio como concluído"}
        </button>
        {completed && <p className="daily-saved" role="status">Muito bem! Sua participação de hoje foi registrada neste aparelho.</p>}
      </section>
      <p className="daily-note">O desafio muda automaticamente a cada dia. Você pode participar no seu ritmo; a conclusão fica salva neste aparelho e navegador.</p>
      <div className="daily-next"><span>✨</span><p><strong>Continue sua jornada</strong> Explore outras atividades e cresça junto com seu grupo.</p><Link to="/inicio">Ver atividades</Link></div>
    </>
  );
}
