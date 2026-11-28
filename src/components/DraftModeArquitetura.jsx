import React from "react";
import { getTechIcon } from "../data/tecnologias";
import CarrosselImagens from "./CarrosselImagens";

/**
 * props:
 * - videoUrl: URL do vídeo (YouTube embed) explicando o modo Draft
 * - descricao: texto explicativo (caso queira trocar)
 * - imagensCarrossel: array de imagens para o carrossel
 * - tecnologias: array de nomes, ex: ["React", "Node.js", "TailwindCSS"]
 * - github: link do repositório
 * - deploy: link do deploy
 * - cartas: array com imagens das cartas para o fundo
 */
function DraftModeArquitetura({
  videoUrl,
  descricao = "O Modo Draft traz uma dinâmica de seleção rápida, tática e focada na capacidade de adaptação imediata do jogador. Em vez de depender do acúmulo gradual de cartas, aqui você é desafiado a tomar decisões estratégicas a cada rodada, escolhendo entre edifícios sorteados para montar o melhor arranjo operacional possível. Essa mecânica exige leitura constante do cenário e planejamento de curto prazo, transformando cada turno em um dilema entre garantir faturamento imediato ou construir bases sólidas para os próximos ciclos.",
  imagensCarrossel = [],
  tecnologias = [],
  github = "https://github.com/PauloMiguelVIdal/joguinho-de-lojas",
  deploy = "https://joguinho-de-lojas.vercel.app/",
  cartas = []
}) {

  // Gera 20 posições de cartas espalhadas e com rotações variadas para o fundo
  // const cartasFundo = Array.from({ length: 20 }).map((_, i) => {
  //   const cartaImg = cartas[i % cartas.length]; // Cicla pelas cartas passadas
  //   return {
  //     id: i,
  //     src: cartaImg,
  //     left: `${Math.floor(Math.random() * 90 + 5)}%`,
  //     top: `${Math.floor(Math.random() * 90 + 5)}%`,
  //     rotate: `${Math.floor(Math.random() * 60 - 30)}deg`,
  //     opacity: Math.random() * 0.15 + 0.05, 
  //   };
  // });

  // Função para colorir palavras-chave no texto
  const renderizarTextoComDestaques = (texto) => {
    // Lista de palavras que receberão destaque (Laranja + Bold)
    const palavrasChave = [
      "seleção rápida", "tática", "adaptação imediata", "decisões estratégicas",
      "arranjo operacional", "leitura constante", "planejamento", "faturamento",
      "bases sólidas", "motor econômico", "pressão", "slots limitados",
      "sinergias", "ROI", "domínio", "diversificação", "timming cirúrgico",
      "topo do mercado"
    ];

    // Divide o texto em partes para evitar conflitos com HTML
    let partes = [texto];
    
    palavrasChave.forEach((palavra) => {
      const novasPartes = [];
      partes.forEach((parte) => {
        if (typeof parte === 'string') {
          const split = parte.split(palavra);
          split.forEach((s, i) => {
            novasPartes.push(s);
            if (i < split.length - 1) {
              novasPartes.push(
                <strong key={`${palavra}-${i}`} className="text-[#F28705] font-bold">
                  {palavra}
                </strong>
              );
            }
          });
        } else {
          novasPartes.push(parte);
        }
      });
      partes = novasPartes;
    });

    return partes;
  };

  return (
    <section id="joguinho" className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-black via-[#6411D9]/90 to-[#F28705]/80 flex items-center justify-center p-4 md:p-8">

      {/* Fundo com degradê radial */}
      <div className="absolute inset-0  bg-gradient-to-b from-[#350973] to-[#F27405] pointer-events-none" />

      {/* 20 cartas espalhadas no fundo (Textura decorativa) */}
      {/* <div className="absolute inset-0 z-0 w-full h-full pointer-events-none overflow-hidden">
        {cartasFundo.map((carta) => (
          <img
            key={carta.id}
            src={carta.src}
            alt=""
            className="absolute w-[8%] md:w-[6%] lg:w-[5%] aspect-[3/4] object-contain rounded-lg shadow-lg border border-white/5"
            style={{
              left: carta.left,
              top: carta.top,
              opacity: carta.opacity,
              transform: `rotate(${carta.rotate})`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply pointer-events-none" />
      </div> */}

      {/* Container central - 80% da largura */}
      <div className="relative z-10 w-[80%] max-w-7xl flex flex-col lg:flex-row gap-6 md:gap-8">

        {/* FRENTE LÚDICA - Esquerda (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col gap-4 order-2 lg:order-1">

          {/* Título "Business Game" */}
          <div className="w-full text-left px-4 mb-8">
            <h2 className="text-white text-2xl md:text-3xl font-bold tracking-wider drop-shadow-[0_0_40px_rgba(100,17,217,0.6)]">
              Business Game
            </h2>
            <h1 className=" text-[#F27405] text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-wider drop-shadow-[0_0_40px_rgba(100,17,217,0.6)]">
              MODO DRAFT
            </h1>
          </div>

          {/* Player de vídeo */}
          <div className="w-full relative rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-purple-500/20 bg-black/40 backdrop-blur-sm">
            <div className="aspect-video relative">
              {videoUrl ? (
                <iframe
                  src={videoUrl}
                  title="Arquitetura - Modo Draft"
                  className="w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-900/50 to-black/50 flex items-center justify-center">
                  <span className="text-white/60 text-lg font-medium">Vídeo em breve</span>
                </div>
              )}
            </div>
          </div>

          {/* Ícones de tecnologias + Links */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Tecnologias */}
<div className="flex-1 flex bg-gradient-to-r from-[#6411D9] to-[#2B0F56] flex-wrap items-center gap-3 bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              {tecnologias.length > 0 ? (
                tecnologias.map((tec) => {
                  const IconComponent = getTechIcon(tec);

                  if (!IconComponent) {
                    return (
                      <span
                        key={tec}
                        className="text-white/70 text-xs bg-white/10 px-3 py-1 rounded-full border border-white/10"
                      >
                        {tec}
                      </span>
                    );
                  }

                  return (
                    <span
                      key={tec}
                      title={tec}
                      className="w-8 h-8 md:w-9 md:h-9 bg-[#6411D9] rounded-full p-1.5 hover:scale-110 transition-transform shadow-lg text-white flex items-center justify-center"
                    >
                      <IconComponent className="w-full h-full" />
                    </span>
                  );
                })
              ) : (
                <span className="text-white/40 text-sm">Tecnologias em breve</span>
              )}
            </div>

            {/* Links: Código e Deploy */}
            <div className="flex gap-3 bg-[#2B0F56] backdrop-blur-sm rounded-xl p-3 border border-white/10">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-2 text-sm md:text-base px-3 py-1 rounded-lg hover:bg-white/5"
              >
                <i className="fab fa-github text-lg"></i>
                Código
              </a>
              <div className="w-px bg-white/10" />
              <a
                href={deploy}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-2 text-sm md:text-base px-3 py-1 rounded-lg hover:bg-white/5"
              >
                <i className="fas fa-external-link-alt text-lg"></i>
                Deploy
              </a>
            </div>
          </div>

        </div>

        {/* FRENTE TÉCNICA - Direita (50%) */}
        <div className="w-full lg:w-[50%] flex flex-col gap-4 order-1 lg:order-2">
          
          {/* Carrossel de imagens */}
          <div className="w-full">
            <CarrosselImagens
              imagens={imagensCarrossel.length > 0 ? imagensCarrossel : ["/api/placeholder/400/300"]}
              nomeProjeto="Modo Draft"
            />
          </div>

          {/* Descrição do Draft COM DESTAQUES */}
          <div className="bg-[#6411D9] backdrop-blur-sm rounded-xl p-6 border border-white/10">
            
            {/* Primeiro Parágrafo com destaque automático */}
            <p className="text-white/90 text-sm md:text-base leading-relaxed">
              {renderizarTextoComDestaques(descricao)}
            </p>

            {/* Segundo Parágrafo (Tratado manualmente) */}
            <div className="text-white/90 text-sm md:text-base leading-relaxed mt-4">
              É a escolha perfeita para testar o seu conhecimento sobre o <strong className="text-[#F28705] font-bold">motor econômico</strong> do jogo sob pressão. Com <strong className="text-[#F28705] font-bold">slots limitados</strong> e ciclos de mercado oscilando, o Draft força o CEO a identificar as melhores <strong className="text-[#F28705] font-bold">sinergias</strong> do inventário e maximizar o <strong className="text-[#F28705] font-bold">ROI</strong> sem margem para erros. Cada partida no Modo Draft entrega uma experiência única, onde o <strong className="text-[#F28705] font-bold">domínio dos filtros</strong>, a <strong className="text-[#F28705] font-bold">diversificação</strong> e o <strong className="text-[#F28705] font-bold">timming cirúrgico</strong> definem quem alcançará o <strong className="text-[#F28705] font-bold">topo do mercado</strong>.
            </div>
            
          </div>

        </div>

      </div>
    </section>
  );
}

export default DraftModeArquitetura;