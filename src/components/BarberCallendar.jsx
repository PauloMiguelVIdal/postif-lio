import React from "react";
import { getTechIcon } from "../data/tecnologias";

import painelAdmin from "../img/img sites/barbearia-admin.png";
import telaAgenda from "../img/img sites/barbearia-dia.png";
import telaCliente from "../img/img sites/barbearia-agendamentos.jpg";

function PhoneMockup({ imagem, alt }) {
  return (
    <div className="relative w-[220px] md:w-[240px] shrink-0">
      <div className="relative rounded-[2rem] border-[6px] border-[#1a1a1a] bg-black overflow-hidden shadow-2xl shadow-black/60">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#1a1a1a] rounded-b-xl z-10" />

        <img
          src={imagem}
          alt={alt}
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}

const telas = [
  {
    imagem: painelAdmin,
    titulo: "Painel do barbeiro",
    desc: "Visão do dia com clientes, serviços e faturamento, além da gestão completa dos agendamentos.",
  },
  {
    imagem: telaAgenda,
    titulo: "Grade de horários",
    desc: "O cliente visualiza os horários disponíveis e ocupados em tempo real, evitando conflitos de agendamento.",
  },
  {
    imagem: telaCliente,
    titulo: "Meus agendamentos",
    desc: "O cliente acompanha suas reservas, acessa o contato via WhatsApp, localização e informações de pagamento.",
  },
];

const tecnologias = [
  'Next.js',
  "React",
  "TailwindCSS",
  "JavaScript",
  "Supabase",
  "PostgreSQL",
];

function BraveBossShowcase() {
  return (
    <section id="barbearia" className="w-full bg-gradient-to-b from-black to-[#350973] py-16 md:py-24 px-4 md:px-10 flex flex-col items-center">
      <div className="w-full max-w-6xl">

        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
          <div>
            <span className="text-[#F28705] text-xs font-bold uppercase tracking-widest inter
">
              Cliente real
            </span>

            <h2 className="inter text-white text-3xl md:text-5xl mt-1">
              Brave Boss
            </h2>

            <p className="text-white/70 text-sm md:text-base mt-2 max-w-xl inter">
              Sistema completo de agendamento desenvolvido para uma barbearia
              real, com painel administrativo para o barbeiro e interface para
              os clientes realizarem e acompanharem seus agendamentos.
            </p>
          </div>

          {/* Badges */}
          <div className="flex gap-4 shrink-0">
            <div className="text-center">
              <span className="block text-white text-xl font-bold">
                2
              </span>

              <span className="text-white/50 text-[11px] uppercase tracking-wide">
                Painéis
              </span>
            </div>

            {/* <div className="text-center">
              <span className="block text-white text-xl font-bold">
                PIX
              </span>

              <span className="text-white/50 text-[11px] uppercase tracking-wide">
                Pagamento
              </span>
            </div> */}

            <div className="text-center">
              <span className="block text-white text-xl font-bold">
                Real
              </span>

              <span className="text-white/50 text-[11px] uppercase tracking-wide">
                Em uso
              </span>
            </div>
          </div>
        </div>

        {/* Mockups */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-10 md:gap-8 mt-12">
          {telas.map((tela) => (
            <div
              key={tela.titulo}
              className="flex flex-col items-center text-center max-w-[240px]"
            >
              <PhoneMockup
                imagem={tela.imagem}
                alt={tela.titulo}
              />

              <h3 className="text-white font-semibold mt-4">
                {tela.titulo}
              </h3>

              <p className="text-white/60 text-sm mt-1 leading-relaxed">
                {tela.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tecnologias + links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-14 bg-black/20 border border-white/10 rounded-2xl p-5">

          {/* Tecnologias */}
          <div className="flex flex-wrap items-center gap-3 ">
            {tecnologias.map((tec) => {
              const match = getTechIcon(tec);

              if (!match) {
                return (
                  <span
                    key={tec}
                    className="text-white/70 text-xs "
                  >
                    {tec}
                  </span>
                );
              }

              return (
                <img
                  key={tec}
                  src={match.icon}
                  alt={match.displayName}
                  title={match.displayName}
                  className="w-8 h-8 rounded-full p-1 hover:scale-110 transition-transform bg-[#6411D9]"
                />
              );
            })}
          </div>

          {/* Links */}
          <div className="flex gap-8">
            <a
              href="https://github.com/PauloMiguelVIdal/barberCallendar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:text-[#F28705] transition-colors"
            >
              <i className="fab fa-github mr-2"></i>
              Código
            </a>

            <a
              href="https://deployagendamento.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:text-[#F28705] transition-colors"
            >
              <i className="fas fa-external-link-alt mr-2"></i>
              Deploy
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BraveBossShowcase;