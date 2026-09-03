import React, { useState } from "react";
import { getTechIcon } from "../data/tecnologias";
import CarrosselImagens from "./CarrosselImagens";
import mapaJoguinho from "../img/joguinhoDeLojaFinal.png";

/**
 * Seção única do Business Game, substituindo os três componentes antigos
 * (BusinessGameHero + DraftModeArquitetura + OutrosModos).
 *
 * Estrutura:
 * - Cabeçalho fixo (título, subtítulo, badge "Projeto 100% autoral")
 * - Imagem do mapa geral do jogo + badges de stats (+150 cartas, 6 setores) — fixos, representam o jogo como um todo
 * - Abas: Draft / Normal / Profundo
 *   - Draft: único modo com vídeo de gameplay (iframe)
 *   - Normal e Profundo: carrossel de imagens (sem vídeo) + badge "em desenvolvimento"
 * - Por aba: descrição, tecnologias e links (Código/Deploy) próprios daquele modo
 *
 * props:
 * - modos: {
 *     draft:    { videoUrl, descricao, imagens, tecnologias, github, deploy },
 *     normal:   { descricao, imagens, tecnologias, github, deploy, progresso },
 *     profundo: { descricao, imagens, tecnologias, github, deploy, progresso },
 *   }
 */
function BusinessGameSection({ modos }) {
  const [abaAtiva, setAbaAtiva] = useState("draft");

  const dadosAba = modos[abaAtiva];
  const temVideo = abaAtiva === "draft" && dadosAba.videoUrl;

  const abas = [
    { id: "draft", label: "Draft" },
    { id: "normal", label: "Normal", progresso: modos.normal?.progresso },
    { id: "profundo", label: "Profundo", progresso: modos.profundo?.progresso },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-black to-[#350973] flex flex-col items-center p-4 md:p-8">
      <div className="relative z-10 w-full max-w-7xl flex flex-col gap-6 py-6">

        {/* Cabeçalho */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-white text-4xl md:text-6xl font-black tracking-wider drop-shadow-[0_0_40px_rgba(100,17,217,0.6)]">
              Business Game
            </h1>
            <p className="text-purple-200/90 text-base md:text-lg font-medium mt-2">
              Jogo de gestão empresarial e simulação econômica
            </p>
          </div>
          <div className="rounded-xl bg-gradient-to-r from-[#F28705] via-[#F2A007] to-[#F28705] px-6 py-2 shadow-lg shadow-orange-500/30">
            <span className="text-white font-bold text-sm tracking-wider uppercase">
              Projeto 100% autoral
            </span>
          </div>
        </div>

        {/* Mapa geral do jogo (fixo, independe da aba) + stats */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-500/30 bg-black/40">
          <div className="relative h-40 sm:h-52 md:h-64 lg:h-72">
            <img
              src={mapaJoguinho}
              alt="Mapa do Business Game"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-0 right-0 px-4 flex flex-wrap items-center justify-center gap-2">
              <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md rounded-full px-4 py-1.5 border border-purple-400/40">
                <span className="text-white font-black text-sm md:text-base">+150</span>
                <span className="text-purple-300/90 text-[11px] md:text-xs font-medium">cartas exclusivas</span>
              </div>
              <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md rounded-full px-4 py-1.5 border border-purple-400/40">
                <span className="text-white font-black text-sm md:text-base">6</span>
                <span className="text-purple-300/90 text-[11px] md:text-xs font-medium">setores econômicos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seletor de abas */}
        <div className="flex gap-2 border-b border-white/10">
          {abas.map((aba) => (
            <button
              key={aba.id}
              onClick={() => setAbaAtiva(aba.id)}
              className={`px-4 py-3 text-sm md:text-base font-bold tracking-wide transition-colors border-b-2 ${
                abaAtiva === aba.id
                  ? "text-[#F28705] border-[#F28705]"
                  : "text-white/60 border-transparent hover:text-white/90"
              }`}
            >
              {aba.label}
              {aba.progresso && (
                <span className="ml-2 text-[10px] font-normal text-white/40 align-middle">
                  {aba.progresso}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Conteúdo da aba ativa */}
        <div className="w-full flex flex-col lg:flex-row gap-6">

          {/* Mídia: vídeo só no Draft, carrossel nos demais */}
          <div className="w-full lg:w-3/5">
            <div className="w-full relative rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-black/40">
              {temVideo ? (
                <div className="aspect-video relative">
                  <iframe
                    src={dadosAba.videoUrl}
                    title={`Business Game - ${abaAtiva}`}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
              ) : (
                <CarrosselImagens
                  imagens={dadosAba.imagens?.length ? dadosAba.imagens : ["/api/placeholder/400/225"]}
                  nomeProjeto={`Modo ${abaAtiva}`}
                />
              )}
            </div>
            {!temVideo && abaAtiva !== "draft" && (
              <p className="text-white/40 text-xs mt-2">
                Captura de tela — este modo ainda não tem vídeo de gameplay.
              </p>
            )}
          </div>

          {/* Descrição + tecnologias + links */}
          <div className="w-full lg:w-2/5 flex flex-col gap-4">
            <div className="bg-[#6411D9]/40 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                {dadosAba.descricao}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              {dadosAba.tecnologias?.map((tec) => {
                const match = getTechIcon(tec);
                return match ? (
                  <img
                    key={tec}
                    src={match.icon}
                    alt={match.displayName}
                    title={match.displayName}
                    className="w-7 h-7 bg-[#6411D9] rounded-full p-1 hover:scale-110 transition-transform"
                  />
                ) : (
                  <span key={tec} className="text-white/70 text-[10px] bg-white/10 px-2 py-0.5 rounded-full border border-white/10">
                    {tec}
                  </span>
                );
              })}
            </div>

            <div className="flex gap-3 bg-[#2B0F56] rounded-xl p-3 border border-white/10 w-fit">
              <a
                href={dadosAba.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-2 text-sm px-2 py-1 rounded-lg hover:bg-white/5"
              >
                <i className="fab fa-github text-lg" />
                Código
              </a>
              <div className="w-px bg-white/10" />
              <a
                href={dadosAba.deploy}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-2 text-sm px-2 py-1 rounded-lg hover:bg-white/5"
              >
                <i className="fas fa-external-link-alt text-lg" />
                Deploy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BusinessGameSection;