import React from "react";
import mapaJoguinho from '../img/joguinhoDeLojaFinal.png'

/**
 * props:
 * - mapaImg: imagem do mapa (esquerda)
 * - videoUrl: URL do vídeo do YouTube (embed)
 * - cartas: array com 6 imagens de carta (serão usadas para gerar o fundo espalhado)
 */
function BusinessGameHero({ mapaImg, videoUrl, cartas = [] }) {

  // Gera 20 posições de cartas espalhadas e com rotações variadas
  const cartasFundo = Array.from({ length: 20 }).map((_, i) => {
    const cartaImg = cartas[i % cartas.length];
    return {
      id: i,
      src: cartaImg,
      left: `${Math.floor(Math.random() * 90 + 5)}%`,
      top: `${Math.floor(Math.random() * 90 + 5)}%`,
      rotate: `${Math.floor(Math.random() * 60 - 30)}deg`,
      duration: `${Math.floor(Math.random() * 12 + 14)}s`,
      delay: `${Math.floor(Math.random() * 10)}s`,
      opacity: Math.random() * 0.3 + 0.2,
    };
  });

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-black  to-[#350973] flex flex-col items-center p-4 md:p-8">

      {/* Keyframes de flutuação das cartas */}
      <style>{`
        @keyframes floatCard {
          0%   { transform: translateY(0px) rotate(var(--rot)); }
          50%  { transform: translateY(-25px) rotate(var(--rot)); }
          100% { transform: translateY(0px) rotate(var(--rot)); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>

      {/* === FUNDO: Cartas espalhadas === */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none overflow-hidden">
        {cartasFundo.map((carta) => (
          <img
            key={carta.id}
            src={carta.src}
            alt=""
            className="absolute w-[10%] md:w-[8%] lg:w-[6%] aspect-[3/4] object-contain rounded-lg shadow-2xl border border-white/10"
            style={{
              left: carta.left,
              top: carta.top,
              opacity: carta.opacity,
              '--rot': carta.rotate,
              transform: `rotate(${carta.rotate})`,
              animation: `floatCard ${carta.duration} ease-in-out ${carta.delay} infinite`,
            }}
          />
        ))}

        {/* Overlay gradiente melhorado */}
        {/* <div className="absolute inset-0 bg-gradient-to-br from-[#6411D9]/60 via-[#6411D9]/20 to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(100,17,217,0.3)_0%,_transparent_50%)] pointer-events-none" /> */}
      </div>

      {/* === CONTEÚDO PRINCIPAL === */}
      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center justify-center min-h-screen py-6">

        {/* Título */}
        <div className="w-full text-left px-4 mb-8">
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-wider drop-shadow-[0_0_40px_rgba(100,17,217,0.6)]">
            Business Game
          </h1>
        </div>

        {/* Container Principal - Mapa (esquerda) e Vídeo (direita) */}
        <div className="w-full flex flex-col lg:flex-row items-stretch gap-6 md:gap-8 px-4">

          {/* MAPA - Esquerda (60%) com badges */}


          {/* VÍDEO - Direita (40%) com descrição */}
          <div className="w-full lg:w-2/5 flex flex-col items-center justify-around gap-4">

            {/* Subtítulo acima do vídeo */}
            <div className="w-full text-center lg:text-left">
              <h2 className="text-purple-200/90 text-xl md:text-2xl lg:text-3xl font-medium tracking-wide drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                Jogo de gestão empresarial <br className="hidden sm:block" />
                e simulação econômica
              </h2>
            </div>

            {/* Vídeo */}
            <div className="w-full relative rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20 bg-black/40 backdrop-blur-sm transition-transform duration-300 hover:scale-[1.02]">
              <div className="aspect-video relative">
                {videoUrl ? (
                  <iframe
                    src={videoUrl}
                    title="Business Game - demonstração"
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-900/50 to-black/50 flex items-center justify-center">
                    <span className="text-white/60 text-lg font-medium">Carregando vídeo...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Banner "Projeto 100% autoral" com gradiente animado */}
            <div className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-[#F28705] via-[#F2A007] to-[#F28705] bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite] shadow-lg shadow-orange-500/30">
              <div className="px-6 py-3 text-center">
                <span className="text-white font-bold text-sm md:text-base tracking-wider uppercase">
                  🚀 Projeto 100% autoral
                </span>
              </div>
            </div>

          </div>
          <div className="w-full lg:w-3/5 relative rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-500/30 bg-black/40 backdrop-blur-sm group transition-transform duration-300 hover:scale-[1.01]">
            <div className="aspect-[4/3] md:aspect-[16/10] relative">

              {/* Imagem do mapa */}
              <img
                src={mapaJoguinho || mapaImg}
                alt="Mapa do Business Game"
                className="w-full h-full object-contain object-center p-2"
              />

              {/* Overlay escuro para destacar o texto */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Badge - FINAL FOUR (topo esquerdo) */}


              {/* Badges inferiores - Estatísticas */}
              <div className="absolute bottom-4 left-0 right-0 px-4 flex flex-wrap items-center justify-center gap-3 md:gap-4">

                {/* +150 Cartas */}
                <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md rounded-full px-5 py-2 border border-purple-400/40 shadow-lg shadow-purple-500/20">
                  <span className="text-white font-black text-lg md:text-xl">+150</span>
                  <span className="text-purple-300/90 text-xs md:text-sm font-medium">cartas exclusivas</span>
                </div>

                {/* 6 Setores */}
                <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md rounded-full px-5 py-2 border border-purple-400/40 shadow-lg shadow-purple-500/20">
                  <span className="text-purple-300 text-lg md:text-xl">📊</span>
                  <span className="text-white font-black text-lg md:text-xl">6</span>
                  <span className="text-purple-300/90 text-xs md:text-sm font-medium">setores econômicos</span>
                </div>

              </div>

              {/* Brilho animado no hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:via-purple-500/5 group-hover:to-transparent transition-all duration-700 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Badge extra - Selo inferior */}
        <div className="mt-8 md:mt-10 px-4">
          <div className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-purple-600/30 to-purple-400/10 border-2 border-purple-400/30 backdrop-blur-sm shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105">
            <span className="text-purple-200/80 text-xs md:text-sm font-bold tracking-widest uppercase flex items-center gap-2">
              <span>🎮</span>
              {/* JOGAR */}
              <span className="w-1 h-1 rounded-full bg-purple-400/50" />
              <span className="font-normal text-purple-300/60">Simulação estratégica</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BusinessGameHero;