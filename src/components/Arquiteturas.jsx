// components/Arquiteturas.js
import React, { useState } from "react";
// import { arquiteturas } from "../data/arquiteturas.js";
import { arquiteturas } from "../data/Arquitetura.js";

const Arquiteturas = () => {
  const [videoAberto, setVideoAberto] = useState(null);

  return (
    <section
      id="arquiteturas"
      className="w-full bg-gradient-to-b from-[#0c0416] to-[#F28705] py-16 px-4 flex flex-col items-center"
      aria-label="Explicações de arquitetura dos projetos"
    >
      <span className="text-[#F28705] text-xs tracking-[0.2em] uppercase font-bold mb-2">
        Raciocínio técnico
      </span>
      <h2 className="do-hyeon-regular text-3xl md:text-4xl text-white text-center mb-4">
        Explicando minhas arquiteturas
      </h2>
      <p className="text-white/70 text-center max-w-xl mb-10 text-sm">
        Aqui eu detalho as decisões técnicas por trás de alguns projetos — não só o que foi
        construído, mas por quê.
      </p>

      <div className="w-full max-w-4xl flex flex-col gap-6">
        {arquiteturas.map((item) => (
          <div
            key={item.id}
            className="bg-[#350973] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6"
          >
            <div className="flex-1">
              <h3 className="text-white text-xl font-semibold mb-2">{item.nome}</h3>
              <p className="text-white/80 text-sm mb-4">{item.resumo}</p>
              <ul className="list-disc list-inside text-white/70 text-sm space-y-1">
                {item.decisoes.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            {item.video && (
              <button
                onClick={() => setVideoAberto(item)}
                className="self-start md:self-center flex items-center gap-2 bg-[#F28705]/10 hover:bg-[#F28705] text-[#F28705] hover:text-black text-sm font-semibold px-4 py-2 rounded-full border border-[#F28705] transition-colors whitespace-nowrap"
              >
                ▶ Assistir explicação
              </button>
            )}
          </div>
        ))}
      </div>

      {videoAberto && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setVideoAberto(null)}
        >
          <div
            className="bg-[#131B64] rounded-xl overflow-hidden max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video w-full">
              <iframe
                src={videoAberto.video}
                title={`Arquitetura - ${videoAberto.nome}`}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
            <div className="p-4 flex justify-between items-center">
              <h4 className="text-white font-semibold">{videoAberto.nome}</h4>
              <button
                onClick={() => setVideoAberto(null)}
                className="text-white border border-white/30 px-3 py-1 rounded-full text-sm hover:border-[#F28705]"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Arquiteturas;