import React from "react";
import { getTechIcon } from "../data/tecnologias";
import CarrosselImagens from "./CarrosselImagens"; // Reutilizando seu carrossel já corrigido

/**
 * props:
 * - imagensNormal: array de imagens do Modo Normal
 * - imagensProfundo: array de imagens do Modo Profundo
 * - tecnologiasNormal: array de techs do Modo Normal
 * - tecnologiasProfundo: array de techs do Modo Profundo
 * - githubNormal: link do repositório do Normal
 * - deployNormal: link do deploy do Normal
 * - githubProfundo: link do repositório do Profundo
 * - deployProfundo: link do deploy do Profundo
 */
function OutrosModos({
  imagensNormal = [],
  imagensProfundo = [],
  tecnologiasNormal = ["React", "TailwindCSS", "TailwindCSS", "Figma","Three.js"],
  tecnologiasProfundo = ["React","TailwindCSS","Figma","Material UI", "React Flow", "Zustand", "Three.js"],
  githubNormal = "#",
  deployNormal = "#",
  githubProfundo = "#",
  deployProfundo = "#",
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#F27405] to-[#6411D9] flex flex-col items-center justify-center p-6 md:p-10">
      
      <div className="relative z-10 w-full max-w-7xl flex flex-col gap-8">
        
        {/* Título "Outros Modos" */}
        <div className="w-full text-left">
          <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider drop-shadow-lg">
            Outros Modos
          </h2>
        </div>

        {/* Grid dos Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

          {/* ============================== */}
          {/* CARD DO MODO NORMAL (Roxo Claro) */}
          {/* ============================== */}
          <div className="bg-gradient-to-br from-[#6411D9] to-[#4a0db3] rounded-3xl p-6 md:p-8 flex flex-col gap-4 border border-white/10 shadow-2xl shadow-purple-900/50">
            
            <div className="flex justify-between items-center">
              <h3 className="text-white text-2xl md:text-3xl font-bold">NORMAL</h3>
              
              {/* Badge de Progresso */}
              <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                <span className="text-white/70 text-xs font-bold tracking-widest uppercase">Desenvolvimento</span>
                <span className="text-[#F28705] font-bold text-sm">90%</span>
              </div>
            </div>

            {/* Carrossel de Imagens */}
            <div className="w-full rounded-xl overflow-hidden border-2 border-white/10 bg-black/30">
              <CarrosselImagens 
                imagens={imagensNormal.length > 0 ? imagensNormal : ["/api/placeholder/400/225"]} 
                nomeProjeto="Modo Normal"
              />
            </div>

            {/* Texto Explicativo */}
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/5">
              <p className="text-white/85 text-sm md:text-base leading-relaxed">
                O <strong className="text-white">Modo Normal</strong> é a experiência clássica e equilibrada do Business Game. 
                Ideal para quem quer construir seu império de forma gradual, gerenciando recursos e expandindo seus negócios 
                sem a pressão de rodadas limitadas.
              </p>
            </div>

            {/* ▼▼▼ ALTERAÇÃO AQUI: TECNOLOGIAS E LINKS NA MESMA LINHA ▼▼▼ */}
            <div className="flex flex-row items-center gap-3 bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              
              {/* Tecnologias (Cresce para ocupar o espaço restante) */}
              <div className="flex-1 flex flex-wrap items-center gap-2">
                {tecnologiasNormal.length > 0 ? (
                  tecnologiasNormal.map((tec) => {
                    const match = getTechIcon(tec);
                    return match ? (
                      <img
                        key={tec}
                        src={match.icon}
                        alt={match.displayName}
                        title={match.displayName}
                        className="w-7 h-7 md:w-8 md:h-8 bg-[#6411D9] rounded-full p-1 hover:scale-110 transition-transform shadow-lg"
                      />
                    ) : (
                      <span key={tec} className="text-white/70 text-[10px] bg-white/10 px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap">
                        {tec}
                      </span>
                    );
                  })
                ) : (
                  <span className="text-white/40 text-sm">Tecnologias em breve</span>
                )}
              </div>

              {/* Links: Código e Deploy (Não encolhe, mantém o tamanho) */}
              <div className="flex shrink-0 items-center gap-2 bg-black/40 rounded-lg px-3 py-1.5 border border-white/10">
                <a
                  href={githubNormal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-1 text-xs md:text-sm px-1.5 py-1 rounded-lg hover:bg-white/5"
                >
                  <i className="fab fa-github text-base"></i>
                  <span className="hidden sm:inline">Código</span>
                </a>
                <div className="w-px h-4 bg-white/10" />
                <a
                  href={deployNormal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-1 text-xs md:text-sm px-1.5 py-1 rounded-lg hover:bg-white/5"
                >
                  <i className="fas fa-external-link-alt text-base"></i>
                  <span className="hidden sm:inline">Deploy</span>
                </a>
              </div>

            </div>
            {/* ▲▲▲ FIM DA ALTERAÇÃO ▲▲▲ */}

          </div>

          {/* ============================== */}
          {/* CARD DO MODO PROFUNDO (Roxo Escuro) */}
          {/* ============================== */}
          <div className="bg-gradient-to-br from-[#2B0F56] to-[#1a072e] rounded-3xl p-6 md:p-8 flex flex-col gap-4 border border-white/5 shadow-2xl shadow-black/80">
            
            <div className="flex justify-between items-center">
              <h3 className="text-white text-2xl md:text-3xl font-bold">PROFUNDO</h3>
              
              {/* Badge de Progresso */}
              <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                <span className="text-white/70 text-xs font-bold tracking-widest uppercase">Desenvolvimento</span>
                <span className="text-[#F28705] font-bold text-sm">70%</span>
              </div>
            </div>

            {/* Carrossel de Imagens */}
            <div className="w-full rounded-xl overflow-hidden border-2 border-white/5 bg-black/50">
              <CarrosselImagens 
                imagens={imagensProfundo.length > 0 ? imagensProfundo : ["/api/placeholder/400/225"]} 
                nomeProjeto="Modo Profundo"
              />
            </div>

            {/* Texto Explicativo */}
            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/5">
              <p className="text-white/80 text-sm md:text-base leading-relaxed">
                O <strong className="text-white">Modo Profundo</strong> é voltado para os veteranos. 
                Nele, os ciclos de mercado oscilam drasticamente entre recessões e economias aquecidas. 
                O planejamento de longo prazo é essencial, e cada decisão pode definir o futuro do seu império.
              </p>
            </div>

            {/* ▼▼▼ ALTERAÇÃO AQUI: TECNOLOGIAS E LINKS NA MESMA LINHA ▼▼▼ */}
            <div className="flex flex-row items-center gap-3 bg-black/40 backdrop-blur-sm rounded-xl p-3 border border-white/5">
              
              {/* Tecnologias (Cresce para ocupar o espaço restante) */}
              <div className="flex-1 flex flex-wrap items-center gap-2">
                {tecnologiasProfundo.length > 0 ? (
                  tecnologiasProfundo.map((tec) => {
                    const match = getTechIcon(tec);
                    return match ? (
                      <img
                        key={tec}
                        src={match.icon}
                        alt={match.displayName}
                        title={match.displayName}
                        className="w-7 h-7 md:w-8 md:h-8 bg-[#350973] rounded-full p-1 hover:scale-110 transition-transform shadow-lg"
                      />
                    ) : (
                      <span key={tec} className="text-white/70 text-[10px] bg-white/10 px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap">
                        {tec}
                      </span>
                    );
                  })
                ) : (
                  <span className="text-white/40 text-sm">Tecnologias em breve</span>
                )}
              </div>

              {/* Links: Código e Deploy (Não encolhe, mantém o tamanho) */}
              <div className="flex shrink-0 items-center gap-2 bg-black/50 rounded-lg px-3 py-1.5 border border-white/10">
                <a
                  href={githubProfundo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-1 text-xs md:text-sm px-1.5 py-1 rounded-lg hover:bg-white/5"
                >
                  <i className="fab fa-github text-base"></i>
                  <span className="hidden sm:inline">Código</span>
                </a>
                <div className="w-px h-4 bg-white/10" />
                <a
                  href={deployProfundo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-1 text-xs md:text-sm px-1.5 py-1 rounded-lg hover:bg-white/5"
                >
                  <i className="fas fa-external-link-alt text-base"></i>
                  <span className="hidden sm:inline">Deploy</span>
                </a>
              </div>

            </div>
            {/* ▲▲▲ FIM DA ALTERAÇÃO ▲▲▲ */}

          </div>

        </div>
      </div>
    </section>
  );
}

export default OutrosModos;