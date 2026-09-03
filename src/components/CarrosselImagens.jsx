import React, { useState, useEffect, useRef } from "react";

const CarrosselImagens = ({ imagens, nomeProjeto }) => {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [estaPausado, setEstaPausado] = useState(false);
  const intervaloRef = useRef(null);

  // ✅ REGRA DE OURO DO REACT: TODOS OS HOOKS SÃO CHAMADOS ANTES DE QUALQUER RETURN
  useEffect(() => {
    // Se estiver pausado ou tiver apenas 1 imagem, não cria o intervalo
    if (estaPausado || imagens.length <= 1) return;

    intervaloRef.current = setInterval(() => {
      setIndiceAtual((prev) => (prev === imagens.length - 1 ? 0 : prev + 1));
    }, 3000); // 3000ms = 3 segundos

    // Limpa o intervalo quando o componente desmontar ou a pausa mudar
    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, [estaPausado, imagens.length]);

  // ✅ O RETURN NULL DEVE VIR DEPOIS DE TODOS OS HOOKS
  if (!imagens || imagens.length === 0) return null;

  const anterior = (e) => {
    e.stopPropagation();
    setIndiceAtual((prev) => (prev === 0 ? imagens.length - 1 : prev - 1));
  };

  const proxima = (e) => {
    e.stopPropagation();
    setIndiceAtual((prev) => (prev === imagens.length - 1 ? 0 : prev + 1));
  };

  return (
    <div 
      className="w-full"
      onMouseEnter={() => setEstaPausado(true)}
      onMouseLeave={() => setEstaPausado(false)}
    >
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
        <img
          src={imagens[indiceAtual]}
          alt={`${nomeProjeto} - imagem ${indiceAtual + 1}`}
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {imagens.length > 1 && (
          <>
            <button
              onClick={anterior}
              aria-label="Imagem anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-[#F28705] text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10"
            >
              ‹
            </button>
            <button
              onClick={proxima}
              aria-label="Próxima imagem"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-[#F28705] text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10"
            >
              ›
            </button>
          </>
        )}
      </div>

      {imagens.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3">
          {imagens.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setIndiceAtual(i);
              }}
              aria-label={`Ir para imagem ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === indiceAtual ? "w-5 bg-[#F28705]" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CarrosselImagens;