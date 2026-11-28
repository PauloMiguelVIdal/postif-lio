import React from "react";
// import belmacio from "../img/img sites/logo barbearia.png";
// import sitePersonal from "../img/img sites/gustavo capa.png";
// import obank from "../img/img sites/obank.png";
import climaOpen from "../img/img sites/climaOpen.png";
// import vaneStore from "../img/img sites/vaneStore.png";
// import businessGame from "../img/img sites/logo Joguinho.png";
import Rocheli from "../img/img sites/Rocheli store.jpg";
import { getTechIcon } from "../data/tecnologias";
import CarrosselImagens from "./CarrosselImagens";

const projetosDestaque = [
  {
    id: 7,
    nome: "Rocheli Store",
    imagens: [Rocheli],
    tecnologias: ["React", "Bcrypt", "Node.js", "TailwindCSS", "JavaScript", "Material UI", "Axios", "React Router", "API"],
    github: "https://github.com/PauloMiguelVIdal/mernProject",
    deploy: "https://mern-project-iota-three.vercel.app/",
    descCompleta:
      "Loja de roupas com autenticação completa: cadastro, login e gestão de produtos. Senhas são tratadas com Bcrypt antes de qualquer persistência. O back-end em Express separa rotas de produto e de usuário para manter responsabilidades isoladas.",
  },
  {
    id: 4,
    nome: "Clima Open",
    imagens: [climaOpen],
    tecnologias: ["React", "TailwindCSS", "JavaScript", "ChartJs", "Material UI", "Axios", "API"],
    github: "https://github.com/PauloMiguelVIdal/ClimaApi",
    deploy: "https://clima-api-six.vercel.app/",
    descCompleta:
      "Consome uma API de clima para mostrar temperatura, previsão e chance de chuva por cidade. Os dados são plotados com Chart.js, e a busca por cidade tem cache local simples para evitar chamadas repetidas à API em consultas recentes.",
  },
];

// const projetosPadrao = [
//   {
//     id: 2,
//     nome: "Personal Gustavo",
//     imagem: sitePersonal,
//     imagens: [sitePersonal],
//     tecnologias: ["React", "CSS", "JavaScript"],
//     github: "https://github.com/PauloMiguelVIdal/personalGustavo",
//     deploy: "https://personal-gustavo-three.vercel.app/",
//     desc: "Um projeto real de site para um personal trainer, com informações geração de ofertas e direcionamento para WhatsApp.",
//     descCompleta:
//       "Projeto real, feito para um cliente personal trainer. O foco foi conversão: apresentar os serviços de forma clara e levar o visitante direto para o WhatsApp com o mínimo de atrito possível, incluindo geração dinâmica de ofertas para aumentar a taxa de contato.",
//     situação: "completo",
//     video: null,
//   },
//   {
//     id: 3,
//     nome: "Vane Store",
//     imagem: vaneStore,
//     imagens: [vaneStore],
//     tecnologias: ["React", "TailwindCSS", "JavaScript", "Material UI", "Axios", "React Router", "API"],
//     github: "https://github.com/PauloMiguelVIdal/lojaFake",
//     deploy: "https://loja-fake-git-main-paulomiguelvidals-projects.vercel.app/",
//     desc: "Um site de loja fictícia, no qual consumi a API Fake Store para popular os produtos.",
//     descCompleta:
//       "Loja fictícia que consome a Fake Store API para popular catálogo, categorias e detalhes de produto. Usei React Router para navegação entre páginas de produto sem recarregar a aplicação, e Axios com tratamento de erro para lidar com falhas de rede da API externa.",
//     situação: "completo",
//     video: null,
//   },
// ];

// Renderiza tecnologias como ícones React (ou badge de texto quando não há ícone cadastrado)
const TecChips = ({ tecnologias, corFundo }) => (
  <div className="flex-1 flex flex-wrap items-center gap-2">
    {tecnologias.length > 0 ? (
      tecnologias.map((tec) => {
        const nomeLimpo = tec.trim();
        const IconComponent = getTechIcon(nomeLimpo);

        if (!IconComponent) {
          return (
            <span
              key={nomeLimpo}
              className="text-white/70 text-[10px] bg-white/10 px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap"
            >
              {nomeLimpo}
            </span>
          );
        }

        return (
          <span
            key={nomeLimpo}
            title={nomeLimpo}
            className={`w-7 h-7 md:w-8 md:h-8 ${corFundo} rounded-full p-1.5 hover:scale-110 transition-transform shadow-lg text-white flex items-center justify-center`}
          >
            <IconComponent className="w-full h-full" />
          </span>
        );
      })
    ) : (
      <span className="text-white/40 text-sm">Tecnologias em breve</span>
    )}
  </div>
);

const Projetos = () => {
  // const [, setVideoAberto] = useState(null);
  // const [cardExpandido] = useState(null);

  return (
    <div
      id="projetos"
      className="projetos-container bg-gradient-to-b from-[#6411D9] to-[#0c0416] w-full p-6 flex flex-col items-center"
    >
      <div className="max-w-7xl w-full">
        {/* NÍVEL 2 — Projetos com profundidade técnica */}
        <div className="mb-6">
          <h2 className="text-white text-xl font-bold inter">
            Projetos com mais profundidade
          </h2>
          <span className="text-[#F28705] text-3xl font-bold uppercase tracking-widest inter">
            Full-stack
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {projetosDestaque.map((projeto) => (
            <div
              key={projeto.id}
              className="bg-gradient-to-br from-[#6411D9] to-[#2B0F56] rounded-3xl p-6 md:p-8 flex flex-col gap-4 border border-white/10 shadow-2xl shadow-purple-900/50"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-white text-2xl md:text-3xl font-bold inter">
                  {projeto.nome}
                </h3>
                <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                  <span className="text-white/70 text-xs font-bold tracking-widest uppercase inter">
                    Full-stack
                  </span>
                </div>
              </div>

              {/* Carrossel de imagens */}
              <div className="w-full rounded-xl overflow-hidden border-2 border-white/10 bg-black/30">
                <CarrosselImagens imagens={projeto.imagens} nomeProjeto={projeto.nome} />
              </div>

              {/* Texto explicativo */}
              <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                <p className="text-white/85 text-sm md:text-base leading-relaxed inter">
                  {projeto.descCompleta}
                </p>
              </div>

              {/* Tecnologias + links na mesma linha */}
              <div className="flex flex-row items-center gap-3 bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                <TecChips tecnologias={projeto.tecnologias} corFundo="bg-[#6411D9]" />

                <div className="flex shrink-0 items-center gap-2 bg-black/40 rounded-lg px-3 py-1.5 border border-white/10">
                  <a
                    href={projeto.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-1 text-xs md:text-sm px-1.5 py-1 rounded-lg hover:bg-white/5"
                  >
                    <i className="fab fa-github text-base"></i>
                    <span className="hidden sm:inline">Código</span>
                  </a>
                  <div className="w-px h-4 bg-white/10" />
                  <a
                    href={projeto.deploy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-semibold hover:text-[#F28705] transition-colors flex items-center gap-1 text-xs md:text-sm px-1.5 py-1 rounded-lg hover:bg-white/5"
                  >
                    <i className="fas fa-external-link-alt text-base"></i>
                    <span className="hidden sm:inline">Deploy</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* NÍVEL 3 — Grid padrão */}
        {/* <div className="mb-6">
          <span className="text-[#F28705] text-xl font-bold uppercase tracking-widest inter">
            Outros projetos
          </span>
          <h2 className="text-white text-3xl font-bold inter">
            Front-end e experimentos
          </h2>
        </div> */}
{/* 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {projetosPadrao.map((projeto) => {
            const expandido = cardExpandido === projeto.id;

            return (
              <div
                key={projeto.id}
                className={`bg-[radial-gradient(circle_at_top_left,_#6411D9,_#350973,_#000000)] rounded-lg shadow-lg flex flex-col items-center p-4 transition-all duration-300 ${
                  expandido ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="w-full aspect-square bg-black relative overflow-hidden rounded-lg flex items-center justify-center mb-4">
                  <img
                    src={projeto.imagem}
                    alt={projeto.nome}
                    className="object-cover w-full h-full rounded-lg"
                  />
                  {projeto.situação.toLowerCase() === "em desenvolvimento" && (
                    <div className="absolute inset-0 bg-gray-800 bg-opacity-80 flex items-center justify-center rounded-lg">
                      <span className="text-white text-lg font-bold">Em desenvolvimento</span>
                    </div>
                  )}

                  {projeto.video && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setVideoAberto(projeto);
                      }}
                      className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 hover:bg-[#F28705] text-white text-xs px-3 py-1.5 rounded-full border border-[#F28705] transition-colors"
                    >
                      ▶ Ver arquitetura
                    </button>
                  )}
                </div>

                <div className="flex flex-col justify-between flex-grow w-full">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white text-xl font-semibold">{projeto.nome}</h3>
                  </div>

                  <p className="text-white text-sm mb-4">{projeto.desc}</p>

                  <div className="tecnologias flex flex-wrap items-center gap-2 mb-4">
                    {projeto.tecnologias.map((tec) => {
                      const nomeLimpo = tec.trim();
                      const IconComponent = getTechIcon(nomeLimpo);

                      if (!IconComponent) {
                        return (
                          <span
                            key={nomeLimpo}
                            className="text-white/70 text-[10px] bg-white/10 px-2 py-0.5 rounded-full border border-white/10"
                          >
                            {nomeLimpo}
                          </span>
                        );
                      }

                      return (
                        <span
                          key={nomeLimpo}
                          title={nomeLimpo}
                          className="w-7 h-7 rounded-full p-1.5 bg-[#6411D9] text-white flex items-center justify-center hover:scale-110 transition-transform shadow"
                        >
                          <IconComponent className="w-full h-full" />
                        </span>
                      );
                    })}
                  </div>

                  {expandido && (
                    <div
                      className="border-t border-white/10 pt-4 mt-1 flex flex-col gap-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CarrosselImagens imagens={projeto.imagens} nomeProjeto={projeto.nome} />
                      <p className="text-white/80 text-sm leading-relaxed">
                        {projeto.descCompleta}
                      </p>
                    </div>
                  )}

                  <div className="links mt-auto flex justify-center space-x-8 pt-4">
                    <a
                      href={projeto.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-white hover:underline"
                    >
                      <i className="fab fa-github"></i> Código
                    </a>
                    <a
                      href={projeto.deploy}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-white hover:underline"
                    >
                      <i className="fas fa-external-link-alt"></i> Deploy
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div> */}
      </div>
    </div>
  );
};

export default Projetos;