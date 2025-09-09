import djawedimg from "./3DE1F9FD-CA2C-4469-B28D-7A9B7BE7BAAB.jpeg";
import { motion } from "framer-motion";             
import imagebg from './images.avif';

export default function Service() {
  return (
    <div
      className="min-h-screen w-full bg-white px-4 py-56 relative"
      style={{
        backgroundImage: `url(${imagebg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Présentation CEO */}
      <section className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 mb-16">
        {/* Texte à gauche */}
        <div className="md:w-1/2 w-full">
          <h2 className="text-3xl font-bold text-red-700 mb-4">Rencontrez notre CEO</h2>
          <p className="text-lg text-gray-700 mb-4">
            <span className="font-semibold">Djawed</span>, fondateur et CEO de DjawedTV, vous souhaite la bienvenue. Fort d'une expérience internationale dans l'accompagnement à l'immigration, il met son expertise et sa passion au service de votre réussite.
          </p>
          <blockquote className="italic text-red-700 border-l-4 border-red-300 pl-4 mb-2">“Notre mission : ouvrir les portes du monde à chacun, avec confiance et professionnalisme.”</blockquote>
        </div>
        {/* Photo à droite */}
        <div className="md:w-1/2 w-full flex justify-center">
          <img src={djawedimg} alt="CEO DjawedTV" className="rounded-full w-56 h-56 object-cover shadow-lg border-4 border-red-200" />
        </div>
      </section>

      {/* Section Pourquoi Nous ? */}
      <section className="max-w-3xl mx-auto bg-red-50 rounded-xl shadow p-8">
        <h3 className="text-2xl font-semibold text-red-700 mb-6 text-center">Pourquoi Nous ?</h3>
        <ul className="space-y-4 text-red-800 text-lg">
          <li className="flex items-start gap-2"><span className="text-red-600 text-xl">✔️</span> Accompagnement personnalisé à chaque étape</li>
          <li className="flex items-start gap-2"><span className="text-red-600 text-xl">✔️</span> Taux de réussite élevé et suivi rigoureux</li>
          <li className="flex items-start gap-2"><span className="text-red-600 text-xl">✔️</span> Réseau international et partenaires de confiance</li>
          <li className="flex items-start gap-2"><span className="text-red-600 text-xl">✔️</span> Conseils adaptés à votre projet et à votre profil</li>
        </ul>
      </section>
    </div>
  );
}
