import React from "react";
import computador from "../img/icons portifólio/computador-portatil.png";
import usuario from "../img/icons portifólio/avatar-de-perfil.png";

const focoTags = [
  "Arquitetura & SOLID",
  "APIs REST",
  "Testes Automatizados",
  "Docker & Prisma",
];

function Introducao() {
  return (
    <section
      id="introducao"
      className="w-full py-16 px-4 flex flex-col items-center gap-8 transition-colors duration-300 bg-gradient-to-b from-[#0c0416] to-black text-white data-[theme=light]:bg-[#FAF9FC] data-[theme=light]:text-[#17151D]"
    >
      {/* SOBRE MIM */}
      <div className="relative w-full max-w-5xl rounded-[20px] p-8 md:p-12 shadow-lg overflow-hidden transition-colors duration-300 bg-[#350973] border border-[#350973]/60 data-[theme=light]:bg-[#F0EBF8] data-[theme=light]:border-[#B99AEF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl bg-[#6411D9]/20 data-[theme=light]:bg-[#E4D8F5]"
        />

        <div className="relative flex items-center justify-between mb-8">
          <h2 className="do-hyeon-regular text-3xl md:text-5xl text-left text-white data-[theme=light]:text-[#350973]">
            SOBRE MIM
          </h2>
          <div className="hidden md:flex flex-col items-end">
            <span className="text-2xl font-bold text-[#F27405] data-[theme=light]:text-[#6411D9]">
              3+
            </span>
            <span className="text-xs uppercase tracking-wider text-[#A6A3AD] data-[theme=light]:text-[#77717F]">
              anos construindo
            </span>
          </div>
        </div>

        <div className="relative flex flex-col md:flex-row items-center gap-10">
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full blur-xl bg-[#6411D9]/30 data-[theme=light]:bg-[#B99AEF]/50"
            />
            <img
              className="relative h-28 w-28 md:h-32 md:w-32 rounded-full border-2 object-cover border-[#6411D9] data-[theme=light]:border-[#6411D9]"
              src={usuario}
              alt="Foto de perfil de Paulo Miguel"
            />
          </div>

          <p className="inter text-left text-base md:text-lg leading-relaxed text-[#A6A3AD] data-[theme=light]:text-[#17151D]">
            Sou Desenvolvedor Full-Stack com foco em{" "}
            <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
              JavaScript e TypeScript
            </strong>
            , construindo aplicações web completas com{" "}
            <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
              React, Next.js e Node.js
            </strong>
            . Tenho perfil analítico e orientado à resolução de problemas,
            transformando ideias em sistemas organizados — desde interfaces
            reativas e gerenciamento de estado até{" "}
            <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
              APIs REST
            </strong>
            , regras de negócio e integração com bancos de dados (
            <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
              PostgreSQL, MySQL e MongoDB
            </strong>
            ). Minha experiência prévia com vendas e atendimento também
            fortaleceu minha comunicação, escuta ativa e foco no usuário final.
          </p>
        </div>
      </div>

      {/* FOCO TÉCNICO & ARQUITETURA */}
      <div className="relative w-full max-w-5xl rounded-[20px] p-8 md:p-12 shadow-lg overflow-hidden transition-colors duration-300 bg-[#350973] border border-[#350973]/60 data-[theme=light]:bg-[#F0EBF8] data-[theme=light]:border-[#B99AEF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full blur-3xl bg-[#350973]/50 data-[theme=light]:bg-[#E4D8F5]"
        />

        <h2 className="relative do-hyeon-regular text-3xl md:text-5xl text-left mb-8 text-white data-[theme=light]:text-[#350973]">
          FOCO TÉCNICO
        </h2>

        <div className="relative flex flex-col md:flex-row items-center gap-10">
          <div className="shrink-0 h-28 w-28 md:h-32 md:w-32 rounded-2xl flex items-center justify-center bg-[#260653] border border-[#350973] data-[theme=light]:bg-[#E4D8F5] data-[theme=light]:border-[#B99AEF]">
            <img
              src={computador}
              alt="Computador"
              className="h-16 w-16 md:h-20 md:w-20 object-contain"
            />
          </div>

          <div className="flex-1">
            <p className="inter text-left text-base md:text-lg leading-relaxed text-[#A6A3AD] data-[theme=light]:text-[#17151D]">
              Hoje meu foco está em elevar o nível de engenharia e
              escalabilidade das aplicações que construo. Aplico{" "}
              <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
                arquitetura MVC, princípios SOLID, Design Patterns
              </strong>{" "}
              e separação de responsabilidades para entregar código modular, limpo
              e fácil de manter. Paralelamente, aprofundo{" "}
              <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
                testes automatizados
              </strong>
              , conteinerização com{" "}
              <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
                Docker
              </strong>{" "}
              e modelagem de dados com{" "}
              <strong className="font-semibold text-white data-[theme=light]:text-[#350973]">
                Prisma
              </strong>
              , buscando sempre entender as decisões técnicas por trás de cada
              solução.
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {focoTags.map((meta) => (
                <span
                  key={meta}
                  className="text-xs font-medium px-3 py-1 rounded-full transition-colors bg-[#260653] text-[#B99AEF] border border-[#6411D9]/40 data-[theme=light]:bg-[#E4D8F5] data-[theme=light]:text-[#350973] data-[theme=light]:border-[#B99AEF]"
                >
                  {meta}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Introducao;