import heroimg from '../hermes-rivera-ahHn48-zKWo-unsplash.jpg'; 
import { motion } from 'framer-motion';
import CTAButton from './ctabutton';
import { useNavigate } from 'react-router-dom';

export default function Acceuil() {
    const navigate = useNavigate();

    return (
        <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <motion.img 
                src={heroimg} 
                className="absolute inset-0 w-full h-full object-cover " 
                alt="Hero" 
                initial={{ opacity: 2 }} 
                animate={{ opacity: 1 }} 
            />
            <motion.div 
                className="relative z-10 text-center px-6 py-8    backdrop-blur-sm"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Immigration CANADA</h1>
                <h2 className="text-2xl font-semibold mb-4 text-white drop-shadow-lg">Satisfait ou ramboursé</h2>
                <p className="text-lg text-white mb-6">Conseils et accompagnement pour réussir votre immigration au Canada</p>
                <CTAButton onClick={() => navigate("/Offres")} />
            </motion.div>
        </div>
    );
}