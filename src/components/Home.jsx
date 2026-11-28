import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi2";
import fotoPerfil2 from "../img/fotoPerfil2.png";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen w-screen bg-gradient-to-b from-[#350973] via-black to-[#0c0416] flex flex-col items-center justify-between py-8"
      aria-label="Seção inicial do portfólio"
    >
      {/* Menu de navegação - TOPO */}
      <nav
        className="hidden lg:flex barraMenu items-center justify-center space-x-12 py-6"
        aria-label="Menu principal"
      >
        <ul className="flex items-center space-x-12">
          {/* <li className="do-hyeon-regular text-white cursor-pointer hover:text-[#F28705] transition-colors text-lg lg:text-xl">
            <a href="#introducao">INTRODUÇÃO</a>
          </li> */}
          <li className="do-hyeon-regular text-white cursor-pointer hover:text-[#F28705] transition-colors text-lg lg:text-xl">
            <a href="#tecnologia">TECNOLOGIAS</a>
          </li>
          <li className="do-hyeon-regular text-white cursor-pointer hover:text-[#F28705] transition-colors text-lg lg:text-xl">
            <a href="#barbearia">BRAVE BOSS</a>
          </li>
          <li className="do-hyeon-regular text-white cursor-pointer hover:text-[#F28705] transition-colors text-lg lg:text-xl">
            <a href="#joguinho">BUSINESS GAME</a>
          </li>
          <li className="do-hyeon-regular text-white cursor-pointer hover:text-[#F28705] transition-colors text-lg lg:text-xl">
            <a href="#projetos">OUTROS PROJETOS</a>
          </li>
        </ul>
      </nav>

      {/* Conteúdo principal - CENTRO (expandido) */}
      <div className="flex-1 flex flex-col lg:flex-row justify-center items-center gap-12 lg:gap-20 px-8 lg:px-20 text-white w-full max-w-7xl">
        {/* Foto de perfil - MAIOR */}
        <div className="relative shrink-0">
          <div className="absolute -inset-6 rounded-full bg-[#F28705]/25 blur-3xl" />
          <div className="relative overflow-hidden rounded-full w-64 h-64 lg:w-80 lg:h-80 border-4 border-[#F28705]/60">
            <img
              className="w-full h-full object-cover"
              src={fotoPerfil2}
              alt="Foto de Paulo Miguel"
            />
          </div>
        </div>

        {/* Texto e redes - MAIORES */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl">
          <span className="inter text-white/70 text-2xl lg:text-3xl">Olá! Sou</span>
          <h1 className="inter text-4xl lg:text-6xl text-[#F28705] font-bold mt-2">
            Paulo Miguel
          </h1>

          <p className="mt-6 inter text-white/85 text-base lg:text-xl leading-relaxed">
                Desenvolvedor Full-Stack com foco em React, Next.js, TypeScript e Node.js.
                        Construo aplicações web completas — da interface e gerenciamento de estado
                        à arquitetura de APIs REST e integração com bancos de dados — com foco em
                        código limpo, modular e escalável.
          </p>

          {/* Ícones de redes sociais - MAIORES */}
          <div
            className="flex justify-center lg:justify-start items-center gap-4 mt-8 flex-wrap"
            aria-label="Links de contato"
          >
            <a
              href="https://github.com/PauloMiguelVIdal/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="containerP bg-white/5 hover:bg-[#F28705] border border-white/10 hover:border-[#F28705] text-white transition-colors p-2.5 rounded-xl inline-flex items-center justify-center"
            >
              <FaGithub className="w-8 h-8 lg:w-9 lg:h-9 text-white" />
            </a>

            <a
              href="https://www.linkedin.com/in/paulo-miguel-vidal-da-silva"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="containerP bg-white/5 hover:bg-[#F28705] border border-white/10 hover:border-[#F28705] text-white transition-colors p-2.5 rounded-xl inline-flex items-center justify-center"
            >
              <FaLinkedin className="w-8 h-8 lg:w-9 lg:h-9 text-white" />
            </a>

            <a
              href={`${process.env.PUBLIC_URL}/curriculo.pdf`}
              download="curriculo.pdf"
              aria-label="Currículo PDF"
              className="containerP bg-white/5 hover:bg-[#F28705] border border-white/10 hover:border-[#F28705] text-white transition-colors px-4 py-2.5 rounded-xl inline-flex items-center gap-2.5"
            >
              <HiDocumentText className="w-8 h-8 lg:w-9 lg:h-9 text-white" />
              {/* <span className="inter font-medium text-base lg:text-lg text-white">
                Currículo
              </span> */}
            </a>
          </div>
        </div>
      </div>

      {/* Badge Desenvolvedor Web - PARTE INFERIOR (MAIOR) */}
      <div className="pb-6">
        <span className="do-hyeon-regular inline-block px-8 py-3 rounded-full border-2 border-[#F28705]/40 text-[#F28705] text-base lg:text-xl tracking-wider uppercase">
          Desenvolvedor Web
        </span>
      </div>
    </section>
  );
}

export default Home;