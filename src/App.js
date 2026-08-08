import './App.css';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import Introducao from './components/Introducao.jsx';
import Projetos from './components/Projetos.jsx';
import Tecnologia from './components/tecnologia.jsx';
import Arquiteturas from './components/Arquiteturas.jsx';
import OutrosModos from './components/OutrosModos.jsx';
import DraftModeArquitetura from './components/DraftModeArquitetura.jsx';
import BusinessGameHero from './components/BusinessGameHero.jsx';
import mapaJoguinho from './img/joguinhoDeLojaFinal.png'

// Importando as imagens (Certifique-se que os caminhos estão corretos)
import card1 from './img/cards/Screenshot 2026-08-03 200240.png'
import img1 from './img/imgDraftMode/img1.png'
import img2 from './img/imgDraftMode/img2.png'
import img3 from './img/imgDraftMode/img3.png'
import img4 from './img/imgDraftMode/img4.png'
import img5 from './img/imgDraftMode/img5.png'

function App() {
  
  // Array com 6 imagens para o fundo do BusinessGameHero (evitando repetir o mesmo card)
  const cartasBusinessGame = [card1];
  
  return (
    <div className="App">
      <Home/>

        <Tecnologia />
      <Introducao/>
      
      {/* --- SESSÃO 1: BUSINESS GAME HERO --- */}
      <BusinessGameHero 
        mapaImg={mapaJoguinho}
        videoUrl="https://www.youtube.com/embed/2ZPiRyqwwYg" 
        cartas={cartasBusinessGame} 
      />

      {/* --- SESSÃO 2: DRAFT MODE (Arquitetura) --- */}
      <DraftModeArquitetura 
        imagensCarrossel={[img1, img2, img3, img4, img5]} 
        tecnologias={['React', 'JavaScript', 'TailwindCSS', 'Figma', 'Three.js']}  
        videoUrl="https://www.youtube.com/embed/2ZPiRyqwwYg"
        cartas={cartasBusinessGame} // Passando o mesmo array para manter a textura do fundo
      />

      <OutrosModos 
  imagensNormal={[img1, img2, img3, img4, img5]}
  imagensProfundo={[img1, img2, img3, img4, img5]} // Coloque as imagens do modo profundo aqui
  tecnologiasNormal={["React", "TailwindCSS", "Figma","Material UI","Three.js"]}
  tecnologiasProfundo={["React","TailwindCSS","Figma","Material UI", "React Flow", "Zustand", "Three.js"]}
/>
      <Projetos/>
      <Arquiteturas/>
      
      {/* <Footer/> */}
    </div>
  );
}

export default App;