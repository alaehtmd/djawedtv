
import { motion } from "framer-motion";
import photooffres from '../sebastiaan-stam-azIO-XUkfok-unsplash.jpg';
import CTAButton from "./ctabutton";
import { useNavigate } from "react-router-dom";

const services = [
  {
    title: "Accompagnement sur mesure",
    description: "Suivi personnalisé de chaque dossier, conseils adaptés à votre profil et à votre projet d’immigration.",
    icon: "🗣️",
  },
  {
    title: "Préparation aux examens de langue",
    description: "Cours de français et d’anglais pour réussir les examens IELTS et TCF Canada.",
    icon: "�",
  },
  {
    title: "Démarches administratives",
    description: "Assistance pour toutes vos démarches auprès des autorités algériennes et canadiennes.",
    icon: "📋",
  },
];

export default function Offres() {
    const navigate = useNavigate();
  return (
    <div>
      <div
        className="relative min-h-screen bg-cover bg-center py-56 px-4"
        style={{ backgroundImage: `url(${photooffres})` }}
      >
        {/* Overlay foncé pour lisibilité */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Contenu avec position relative pour passer au-dessus de l’overlay */}
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Nos Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 8px 32px rgba(255,255,255,0.15)",
                }}
                className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow-lg p-8 flex flex-col items-center text-center"
              >
                <span className="text-5xl mb-4 text-white">{service.icon}</span>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white mb-4">{service.description}</p>
               
              </motion.div>
            ))}
          </div>
          {/* Nouvelle section explicative sur un rectangle avec blur */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="backdrop-blur-lg rounded-2xl shadow-xl p-10 mt-24 max-w-4xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white text-center">Découvrez des offres personnalisées</h1>
            <p className="text-lg text-white mb-6 text-center">
              Nous proposons des solutions sur mesure pour chaque étape de votre projet d’immigration.<br />
              Notre bureau s'engage à vous fournir :
            </p>
            <ul className="list-disc pl-8 space-y-3 text-left text-base text-white">
              <li className="font-semibold ">Une formation linguistique sur un maximum de 50 jours.</li>
              <li className="font-semibold ">Passation des examens TCFC et IELTS</li>
              <li className="font-semibold ">Paiement du WES (World Education Services)</li>
              <li className="font-semibold ">Déclaration des intérêts Entrée Express et Arrima</li>
              <li className="font-semibold ">Expédition du dossier au WES</li>
            </ul>
            <div className="flex justify-center mt-8">
              <CTAButton onClick={() => navigate("/contact")} />                       
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
