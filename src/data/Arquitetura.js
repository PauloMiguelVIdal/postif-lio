export const arquiteturas = [
  {
    id: 7,
    nome: "Rocheli",
    resumo: "Loja de roupas com autenticação de usuários e fluxo completo de carrinho.",
    decisoes: [
      "Senhas tratadas com Bcrypt antes de qualquer persistência no banco.",
      "Rotas de produto e de usuário separadas no back-end em Express, para isolar responsabilidades.",
      "Modelagem no MongoDB pensada para consultas rápidas de catálogo, evitando joins custosos.",
    ],
    video: "https://www.youtube.com/embed/SEU_ID_AQUI",
  },
  {
    id: 4,
    nome: "Clima Open",
    resumo: "Consumo de API externa de clima com cache local para evitar chamadas repetidas.",
    decisoes: [
      "Uso de Axios com interceptor para tratar erros de rede de forma centralizada.",
      "Estado da aplicação estruturado para permitir troca rápida de cidade sem re-render desnecessário.",
    ],
    video: null, // sem vídeo — aparece só o texto
  },
];