import './App.css';
// import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import Introducao from './components/Introducao.jsx';
import Projetos from './components/Projetos.jsx';
import Tecnologia from './components/tecnologia.jsx';

// import OutrosModos from './components/OutrosModos.jsx';
import DraftModeArquitetura from './components/DraftModeArquitetura.jsx';
// import BusinessGameHero from './components/BusinessGameHero.jsx';
// import mapaJoguinho from './img/joguinhoDeLojaFinal.png'
import BraveBossShowcase from './components/BarberCallendar.jsx'
// import BusinessGameSection from './components/BusinessGameSection.jsx';
// Importando as imagens (Certifique-se que os caminhos estão corretos)
import card1 from './img/cards/Screenshot 2026-08-03 200240.png'
import img1 from './img/imgDraftMode/img1.png'
import img2 from './img/imgDraftMode/img2.png'
import img3 from './img/imgDraftMode/img3.png'
import img4 from './img/imgDraftMode/img4.png'
import img5 from './img/imgDraftMode/img5.png'
import ContatoFlutuante from './components/ContatoFlutuante.jsx';
import gsap from 'gsap';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP)





function App() {

  // Array com 6 imagens para o fundo do BusinessGameHero (evitando repetir o mesmo card)
  const cartasBusinessGame = [card1];
  const context = useRef(null)

  useEffect(() => {

    const lenis = new Lenis({
      smoothWheel: true,
      easing:5,
      lerp: 0.04
    })

    lenis.on("scroll", ScrollTrigger.update)

    const update = (time) => lenis.raf(1000 * time)

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(update)
    }

  }, [])

  return (
    <div ref={context} className="App">
      <Home />
      <Tecnologia />
      <Introducao />
      <BraveBossShowcase />
      {/* <BusinessGameSection
  modos={{
    draft: {
      videoUrl: "https://youtube.com/embed/...",
      descricao: "O Modo Draft traz uma dinâmica de seleção rápida...",
      imagens: [card1, card1],
      tecnologias: ["React", "Zustand", "TailwindCSS"],
      github: "https://github.com/...",
      deploy: "https://...",
    },
    normal: {
      descricao: "O Modo Normal é a experiência clássica...",
      imagens: [img1, img2],
      tecnologias: ["React", "TailwindCSS", "Figma"],
      github: "#",
      deploy: "#",
      progresso: "90%",
    },
    profundo: {
      descricao: "O Modo Profundo é voltado para veteranos...",
      imagens: [img3],
      tecnologias: ["React", "Zustand", "React Flow"],
      github: "#",
      deploy: "#",
      progresso: "70%",
    },
  }}
/> */}
      {/* --- SESSÃO 1: BUSINESS GAME HERO --- */}
      {/* <BusinessGameHero 
        mapaImg={mapaJoguinho}
        videoUrl="https://www.youtube.com/embed/2ZPiRyqwwYg" 
        cartas={cartasBusinessGame} 
      /> */}

      {/* --- SESSÃO 2: DRAFT MODE (Arquitetura) --- */}
      <DraftModeArquitetura
        imagensCarrossel={[img1, img2, img3, img4, img5]}
        tecnologias={['React', 'JavaScript', 'TailwindCSS', 'Figma', 'Three.js']}
        videoUrl="https://www.youtube.com/embed/w03lVrePxOQ"
        cartas={cartasBusinessGame} // Passando o mesmo array para manter a textura do fundo
      />

      {/* <OutrosModos 
  imagensNormal={[img1, img2, img3, img4, img5]}
  imagensProfundo={[img1, img2, img3, img4, img5]} // Coloque as imagens do modo profundo aqui
  tecnologiasNormal={["React", "TailwindCSS", "Figma","Material UI","Three.js"]}
  tecnologiasProfundo={["React","TailwindCSS","Figma","Material UI", "React Flow", "Zustand", "Three.js"]}
/> */}
      <Projetos />
      <ContatoFlutuante />
      {/* <Arquiteturas/> */}

      {/* <Footer/> */}
    </div>
  );
}

export default App;