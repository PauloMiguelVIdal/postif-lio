import React from "react";
import computador from "../img/icons portifólio/computador-portatil.png";
import usuario from "../img/icons portifólio/avatar-de-perfil.png";

function Introducao() {
  return (
    <div
      id="introducao"
      className="min-h-screen w-full bg-gradient-to-b from-[#0c0416] to-black flex flex-col items-center pt-10 px-4 pb-16"
    >
      {/* SOBRE MIM */}
      <div className="relative w-full max-w-5xl bg-gradient-to-br from-[#6411D9] to-[#2B0F56] rounded-[20px] p-8 md:p-12 shadow-lg mb-8 border border-white/5 overflow-hidden">
        {/* Glow decorativo de fundo, preenche o espaço vazio do card sem distrair do texto */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#F28705]/10 blur-3xl pointer-events-none" />

        <div className="relative flex items-center justify-between mb-8">
          <h1 className="do-hyeon-regular text-3xl md:text-5xl text-[#F28705] text-left">
            SOBRE MIM
          </h1>
          <div className="hidden md:flex flex-col items-end">
            <span className="text-white text-2xl font-bold">3+</span>
            <span className="text-white/60 text-xs uppercase tracking-wider">
              anos estudando
            </span>
          </div>
        </div>

        <div className="relative flex flex-col md:flex-row items-center gap-10">
          <div className="relative shrink-0">
            <div className="absolute -inset-3 rounded-full bg-[#F28705]/30 blur-xl" />
            <img
              className="relative h-28 w-28 md:h-32 md:w-32 rounded-full border-2 border-[#F28705]/70 object-cover"
              src={usuario}
              alt="Foto de perfil"
            />
          </div>

          <p className="inter text-white/90 text-left text-base md:text-lg leading-relaxed">
            Desde cedo, percebi que a busca por aprendizado é algo natural para
            mim. Sempre fui motivado por <strong className="text-white">novos desafios</strong> e, ao
            descobrir a <strong className="text-white">programação</strong>, vi que essa área seria
            uma excelente forma de canalizar essa curiosidade. Além de gostar
            de acompanhar os <strong className="text-white">avanços tecnológicos</strong>, encontrei
            na programação uma maneira de estar sempre aprendendo e evoluindo,
            enquanto crio <strong className="text-white">soluções práticas</strong> e{" "}
            <strong className="text-white">inovadoras</strong>.
          </p>
        </div>
      </div>

      {/* OBJETIVOS FUTUROS */}
      <div className="relative w-full max-w-5xl bg-gradient-to-br from-[#6411D9] to-[#2B0F56] rounded-[20px] p-8 md:p-12 shadow-lg border border-white/5 overflow-hidden">
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-purple-400/10 blur-3xl pointer-events-none" />

        <h1 className="relative do-hyeon-regular text-3xl md:text-5xl text-[#F28705] text-left mb-8">
          OBJETIVOS FUTUROS
        </h1>
        <div className="relative flex flex-col md:flex-row items-center gap-10">
          <div className="shrink-0 h-28 w-28 md:h-32 md:w-32 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <img
              src={computador}
              alt="Computador"
              className="h-16 w-16 md:h-20 md:w-20 object-contain"
            />
          </div>

          <div className="flex-1">
            <p className="inter text-white/90 text-left text-base md:text-lg leading-relaxed">
              Atualmente, estou focado em aprimorar minhas habilidades no{" "}
              <strong className="text-white">front-end</strong>, especialmente com{" "}
              <strong className="text-white">React</strong>, para dominar completamente essa área. Além
              disso, estou expandindo meus conhecimentos no{" "}
              <strong className="text-white">back-end</strong>, buscando uma base sólida em tecnologias
              como <strong className="text-white">Express</strong> e <strong className="text-white">Node.js</strong>. Meu
              objetivo é me tornar um <strong className="text-white">desenvolvedor full-stack</strong>,
              capaz de criar aplicações completas e robustas, combinando um{" "}
              <strong className="text-white">front-end moderno</strong> com um{" "}
              <strong className="text-white">back-end eficiente</strong>.
            </p>

            {/* Chips que reforçam o objetivo, preenchendo a base do card */}
            <div className="flex flex-wrap gap-2 mt-5">
              {["React avançado", "Node.js", "Express", "Full-stack"].map((meta) => (
                <span
                  key={meta}
                  className="text-xs text-[#F28705] border border-[#F28705]/30 px-3 py-1 rounded-full"
                >
                  {meta}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Introducao;