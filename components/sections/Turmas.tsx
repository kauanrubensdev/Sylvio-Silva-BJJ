import type { CSSProperties } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import {
  participarUrl,
  requisitoParticipacao,
  site,
  turmas,
} from "@/lib/config";

export default function Turmas() {
  return (
    <section id="turmas" className="border-b border-white/10 bg-tinta">
      <div className="secao wrap">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow numero="04" data-reveal="fade-up">
              Turmas e horários
            </Eyebrow>
            <h2 className="titulo mt-4" data-reveal="text">
              Treinos para crianças e jovens.
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed text-nevoa md:text-base"
            data-reveal="fade-up"
          >
            Aulas regulares de Jiu-Jitsu no bairro São Benedito, com
            acompanhamento do professor {site.responsavel}.
          </p>
        </div>

        <ul
          data-reveal-stagger
          className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10"
        >
          {turmas.map((turma, index) => (
            <li
              key={turma.nome}
              data-reveal="stagger"
              style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
              className="border border-t-2 border-white/15 border-t-ouro bg-black p-6 sm:p-8"
            >
              <h3 className="font-display text-4xl leading-none tracking-wide text-white sm:text-5xl">
                {turma.nome}
              </h3>

              <dl className="mt-6 divide-y divide-white/10 border-t border-white/10 text-sm sm:text-base">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2.5 text-nevoa">
                    <Users
                      size={18}
                      className="shrink-0 text-ouro"
                      aria-hidden="true"
                    />
                    <span>Faixa etária</span>
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {turma.faixaEtaria}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2.5 text-nevoa">
                    <Calendar
                      size={18}
                      className="shrink-0 text-ouro"
                      aria-hidden="true"
                    />
                    <span>Dias</span>
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {turma.dias}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2.5 text-nevoa">
                    <Clock
                      size={18}
                      className="shrink-0 text-ouro"
                      aria-hidden="true"
                    />
                    <span>Horário</span>
                  </dt>
                  <dd className="text-right font-semibold text-ouro">
                    {turma.horario}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div
          data-reveal="fade-up"
          className="mt-6 flex flex-col justify-between gap-6 border border-ouro/30 bg-black/70 p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-ouro"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ouro">
                Requisito para participação
              </p>
              <p className="mt-1 text-base text-white sm:text-lg">
                {requisitoParticipacao}
              </p>
            </div>
          </div>

          <a
            href={participarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ouro w-full shrink-0 sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Quero participar</span>
            <span className="sr-only"> (abre em nova aba: WhatsApp)</span>
          </a>
        </div>

        <p
          data-reveal="fade-up"
          className="mt-5 flex flex-wrap items-center gap-2 text-sm text-nevoa"
        >
          <MapPin size={16} className="shrink-0 text-ouro" aria-hidden="true" />
          <span>
            Local das aulas:{" "}
            <a
              href={site.endereco.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 underline decoration-white/30 underline-offset-4 transition-colors hover:text-ouro hover:decoration-ouro"
            >
              {site.endereco.completo}
            </a>
          </span>
        </p>
      </div>
    </section>
  );
}
