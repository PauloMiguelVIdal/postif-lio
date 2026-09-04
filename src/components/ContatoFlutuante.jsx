import linkedin from "../img/icons portifólio/linkedin.png";

const LINKEDIN_URL = 'https://www.linkedin.com/in/paulo-miguel-vidal-da-silva/?locale=pt';

function ContatoFlutuante() {
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-6 right-6 z-50
        flex items-center gap-2
        bg-[#0A66C2] hover:bg-[#004182]
        text-white font-semibold
        px-4 py-3 rounded-full
        shadow-lg shadow-black/40
        transition-all duration-300
        hover:scale-105
        group
      "
      aria-label="Entre em contato comigo pelo LinkedIn"
    >
      <img className="w-[22px]" src={linkedin} size={22} alt="linkedin"/>
      <span className="hidden sm:inline-block max-w-0 group-hover:max-w-xs overflow-hidden whitespace-nowrap transition-all duration-300">
        Fale comigo
      </span>
    </a>
  );
}

export default ContatoFlutuante;