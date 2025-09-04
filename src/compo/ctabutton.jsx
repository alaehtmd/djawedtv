import { motion } from "framer-motion";

export default function CTAButton(props) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full shadow-lg font-bold text-xl transition-colors duration-300 focus:outline-none "
      onClick={props.onClick}
    >
      Découvrir maintenant
    </motion.button>
  );
}