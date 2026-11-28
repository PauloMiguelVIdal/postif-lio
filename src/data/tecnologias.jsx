// import html from "../img/icons portifólio/html.png";
// import css from "../img/icons portifólio/css.png";
// import js from "../img/icons portifólio/javascript.png";
// import react from "../img/icons portifólio/react.png";
// import node from "../img/icons portifólio/Node.png";
// import mongodb from "../img/icons portifólio/MongoDB.png";
// import tailwind from "../img/icons portifólio/tailwindCss.png";
// import bootstrap from "../img/icons portifólio/bootstrap.png";
// import figma from "../img/icons portifólio/figma.png";
// import materialUI from "../img/icons portifólio/MaterialUI.png";
// import typescript from "../img/icons portifólio/typescriptLogo.png";
// import nextjs from "../img/icons portifólio/nextLogo.png";
// import postgres from "../img/icons portifólio/postgress.png";
// import prisma from "../img/icons portifólio/prismaLogo.png";
// import reactFlow from '../img/icons portifólio/reactFlow.png'
// import zustand from '../img/icons portifólio/zustandIcon.png'
// import treeJs from '../img/icons portifólio/Three.js icon.png'
// import supabase from '../img/icons portifólio/supabase.png'
// // import { useState } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaFigma,
} from "react-icons/fa";
import {
  SiMongodb,
  SiTailwindcss,
  SiMui,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiThreedotjs,
} from "react-icons/si";
import { TbTopologyStar3, TbCube } from "react-icons/tb";




export const tecnologias = [
  { id: 1, name: "HTML", Icon: FaHtml5 },
  { id: 2, name: "CSS", Icon: FaCss3Alt },
  { id: 3, name: "JavaScript", Icon: FaJs },
  { id: 4, name: "React", Icon: FaReact },
  { id: 5, name: "Node.js", Icon: FaNodeJs },
  { id: 6, name: "MongoDB", Icon: SiMongodb },
  { id: 7, name: "TailwindCSS", Icon: SiTailwindcss },
  { id: 8, name: "Bootstrap", Icon: FaBootstrap },
  { id: 9, name: "Figma", Icon: FaFigma },
  { id: 10, name: "Material UI", Icon: SiMui },
  { id: 11, name: "TypeScript", Icon: SiTypescript },
  { id: 12, name: "Next.js", Icon: SiNextdotjs },
  { id: 13, name: "PostgreSQL", Icon: SiPostgresql },
  { id: 14, name: "Prisma", Icon: SiPrisma },
  { id: 15, name: "React Flow", Icon: TbTopologyStar3 },
  { id: 16, name: "Zustand", Icon: TbCube },
  { id: 17, name: "Three.js", Icon: SiThreedotjs },
  { id: 18, name: "Supabase", Icon: SiSupabase },
];


// export const tecnologias = [
//   { id: 1, name: "HTML", icon: html, desc: "Linguagem de marcação para estruturar páginas web.", mySkill: "É uma linguagem que domino bem.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Joguinho de loja, Portfólio pessoal, e Sistema de cadastro." },
//   { id: 2, name: "CSS", icon: css, desc: "Linguagem de estilo para estilizar páginas web.", mySkill: "Tenho experiência em criar layouts responsivos.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Portfólio pessoal, Sistema de cadastro, e Página de vendas." },
//   { id: 3, name: "JavaScript", icon: js, desc: "Linguagem de programação para adicionar interatividade às páginas web.", mySkill: "Uso frequentemente para criar funcionalidades dinâmicas.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Joguinho de loja, Sistema de cadastro, e Aplicação de tarefas." },
//   { id: 4, name: "React", icon: react, desc: "Biblioteca JavaScript para construir interfaces de usuário.", mySkill: "Tenho experiência em criar componentes reutilizáveis.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Portfólio pessoal, Aplicação de tarefas, e Dashboard de controle." },
//   { id: 5, name: "Node.js", icon: node, desc: "Ambiente de execução JavaScript para backend.", mySkill: "Uso para criar APIs e servidores.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: API de cadastro, Sistema de autenticação, e Backend de e-commerce." },
//   { id: 6, name: "MongoDB", icon: mongodb, desc: "Banco de dados NoSQL orientado a documentos.", mySkill: "Tenho conhecimento em modelagem de dados.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Sistema de cadastro, API de autenticação, e Aplicação de tarefas." },
//   { id: 7, name: "TailwindCSS", icon: tailwind, desc: "Framework CSS utilitário para estilização rápida.", mySkill: "Uso para criar designs modernos e responsivos.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Portfólio pessoal, Dashboard de controle, e Página de vendas." },
//   { id: 8, name: "Bootstrap", icon: bootstrap, desc: "Framework CSS para desenvolvimento rápido de interfaces.", mySkill: "Tenho experiência em usar seus componentes prontos.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Sistema de cadastro, Página de vendas, e Portfólio pessoal." },
//   { id: 9, name: "Figma", icon: figma, desc: "Ferramenta de design colaborativo para interfaces.", mySkill: "Uso para criar protótipos e wireframes.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Design de portfólio, Aplicação de tarefas, e Página de vendas." },
//   { id: 10, name: "Material UI", icon: materialUI, desc: "Biblioteca de componentes React baseada no Material Design.", mySkill: "Utilizo para criar interfaces modernas e consistentes.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Design da vane store, Aplicação de tarefas, e Página de vendas." },
//   { id: 11, name: "TypeScript", icon: typescript, desc: "Superset tipado do JavaScript que compila para JavaScript puro.", mySkill: "Uso para escrever código mais seguro e com melhor manutenção.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: API de cadastro, Sistema de autenticação, e Dashboard de controle." },
//   { id: 12, name: "Next.js", icon: nextjs, desc: "Framework React para renderização híbrida e geração de sites estáticos.", mySkill: "Tenho experiência em criar aplicações full-stack com SSR e SSG.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Portfólio pessoal, Dashboard de controle, e Página de vendas." },
//   { id: 13, name: "PostgreSQL", icon: postgres, desc: "Sistema de banco de dados relacional objeto de código aberto.", mySkill: "Tenho conhecimento em consultas SQL e modelagem relacional.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Sistema de cadastro, API de autenticação, e Backend de e-commerce." },
//   { id: 14, name: "Prisma", icon: prisma, desc: "ORM moderno para Node.js e TypeScript.", mySkill: "Uso para modelar dados e fazer consultas de forma segura e tipada.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: API de cadastro, Sistema de autenticação, e Backend de e-commerce." },
//   { id: 15, name: "React Flow", icon: reactFlow, desc: "Biblioteca para criação de diagramas e fluxogramas interativos com React.", mySkill: "Utilizo para visualizar fluxos de dados e processos de forma intuitiva.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Visualização de fluxo de dados, Diagrama de processos, e Mapeamento de rotas." },
//   { id: 16, name: "Zustand", icon: zustand, desc: "Biblioteca de gerenciamento de estado minimalista para React.", mySkill: "Uso para gerenciar estados globais de forma simples e performática.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Gerenciamento de estado do carrinho, Controle de autenticação, e Sistema de temas." },
//   { id: 17, name: "Three.js", icon: treeJs, desc: "Biblioteca JavaScript para criar e exibir gráficos 3D interativos no navegador.", mySkill: "Utilizo para criar visualizações 3D, animações e experiências imersivas na web.", myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Visualização 3D de produtos, Ambiente interativo 3D, e Animação de dados espaciais." },
//   { 
//     id: 18, 
//     name: "Supabase", 
//     icon: supabase, 
//     desc: "Plataforma Backend-as-a-Service baseada em PostgreSQL, com banco de dados, autenticação, APIs e armazenamento.", 
//     mySkill: "Utilizo para criar backends completos, gerenciar bancos de dados, autenticação de usuários e APIs de forma integrada.", 
//     myProjects: "Eu utilizei essa tecnologia nos seguintes projetos: Sistema de agendamento, Dashboard de gerenciamento, e Sistema de autenticação." 
//   }];

// // Aliases: variações de grafia que você usa nos projetos e que devem
// // apontar para o mesmo ícone. Adicione novas variações aqui conforme surgirem.
// const aliases = {
//   "nodejs": "node.js",
//   "node": "node.js",
//   "chartjs": "chart.js",
//   "chart js": "chart.js",
//   "tailwind": "tailwindcss",
//   "materialui": "material ui",
//   "reactrouter": "react router",
//   "postgresql": "postgresql",
//   "postgres": "postgresql",
//   "reactflow": "react flow",
//   "zf": "zustand",
//   "sb": "supabase",
// };

// Remove espaços extras, acentos e caixa — para comparar nomes de forma tolerante
// function normalize(name) {
//   const clean = name
//     .trim()
//     .toLowerCase()
//     .normalize("NFD")
//     .replace(/[\u0300-\u036f]/g, ""); // remove acentos
//   return aliases[clean] || clean;
// }

// Mapa normalizado nome -> ícone
// const normalizedIconMap = tecnologias.reduce((acc, t) => {
//   acc[normalize(t.name)] = { icon: t.name, displayName: t.name };
//   return acc;
// }, {});

// /**
//  * Busca o ícone de uma tecnologia pelo nome, tolerando variações de grafia.
//  * Retorna { icon, displayName } se encontrar, ou null se não houver ícone
//  * cadastrado — nesse caso, quem chamar deve exibir apenas o nome como texto.
//  */
export function getTechIcon(techName) {
  if (!techName) return null;
  const normalized = techName.trim().toLowerCase();
  const found = tecnologias.find(
    (item) => item.name.trim().toLowerCase() === normalized
  );
  return found ? found.Icon : null;
} 



