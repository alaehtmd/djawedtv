import heroimg from '../hermes-rivera-ahHn48-zKWo-unsplash.jpg'; 
import { motion } from 'framer-motion';
import CTAButton from './ctabutton';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Acceuil() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(0);

    const programmes = [
        { title: "Entrée Express", description: "Programme rapide pour les travailleurs qualifiés souhaitant immigrer au Canada.", icon: "🚀" },
        { title: "Programme des candidats des provinces (PCP)", description: "Obtenez une nomination provinciale pour accélérer votre immigration.", icon: "🏞️" },
        { title: "Arrima", description: "Accompagnement complet dans le processus d'immigration.", icon: "🎓" },
        { title: "Regroupement familial", description: "Facilitez la réunification avec vos proches grâce à nos conseils personnalisés.", icon: "👨‍👩‍👧‍👦" },
    ];

    return (
        <div className="relative w-full min-h-screen overflow-hidden">
            {/* Image de fond qui couvre toute la page */}
            <motion.img 
                src={heroimg} 
                className="fixed top-0 left-0 w-full h-full object-cover -z-10" 
                alt="Hero" 
                initial={{ opacity: 2 }} 
                animate={{ opacity: 1 }} 
            />

            {/* Contenu complet avec fond flou */}
            <div className="backdrop-blur-sm backdrop-brightness-95">
                
                {/* Hero Section */}
                <section className="min-h-screen flex items-center justify-center px-6 py-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Immigration CANADA</h1>
                        <h2 className="text-2xl font-semibold mb-4 text-white drop-shadow-lg">Satisfait ou remboursé</h2>
                        <p className="text-lg text-white mb-6">Conseils et accompagnement pour réussir votre immigration au Canada</p>
                        <CTAButton onClick={() => navigate("/Offres")} />
                    </motion.div>
                </section>

                {/* Programmes Section */}
                <section className="w-full py-16 px-4">
                    <div className="max-w-3xl mx-auto text-center mb-10">
                        <h1 className="text-4xl font-bold text-white mb-4">Nos programmes phares</h1>
                        <h2 className="text-xl font-semibold mb-4 text-white drop-shadow-lg">Découvrez les solutions les plus demandées pour réussir votre projet d’immigration.</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                        {programmes.map((p, idx) => (
                            <motion.button

                                key={p.title}
                                onClick={() => setSelected(idx)}
                                className={`px-6 py-3 rounded-full font-semibold border transition-all duration-200 ${selected === idx ? 'bg-red-600 text-white border-red-700 shadow-lg' : 'bg-white text-red-700 border-red-300 hover:bg-red-50'}`}
                            >
                                {p.icon} {p.title}
                            </motion.button>
                        ))}
                    </div>
                    <motion.div
                        key={selected}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="max-w-xl mx-auto bg-white/80 rounded-xl shadow p-8 text-center"
                    >
                        <div className="text-5xl mb-4">{programmes[selected].icon}</div>
                        <h3 className="text-2xl font-bold text-red-700 mb-2">{programmes[selected].title}</h3>
                        <p className="text-gray-700 text-lg">{programmes[selected].description}</p>
                    </motion.div>
                </section>
            </div>
        </div>
    );
}
