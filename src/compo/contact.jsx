import React from "react";
import cntctimg from './images.avif';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden p-7">

      {/* Background image */}
      <motion.img
        src={cntctimg}
        alt="Contact background"
        className="absolute inset-2 w-full h-full object-cover blur-sm y-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Overlay pour lisibilité */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenu principal */}
      <div className="relative z-10 flex flex-col items-center justify-center  space-y-5 mt-40">

        <h1 className="text-3xl font-bold text-white">Contactez Nous!</h1>
        <h2 className="text-white">pour répondre à toutes vos questions</h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-8 mt-4 flex flex-col items-center space-y-6"
        >

          {/* Téléphone & Email */}
          <div className="flex flex-col md:flex-row md:justify-around items-center gap-8 w-full">
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-gray-200 mb-2">Téléphone</span>
              <a href="tel:+213560825162" className="text-lg text-gray-100 font-semibold hover:underline">
                +213 560 82 51 62
              </a>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-gray-200 mb-2">Email</span>
              <a href="mailto:immigrationdjawedtv@gmail.com" className="text-lg text-gray-100 font-semibold hover:underline">
                immigrationdjawedtv@gmail.com
              </a>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className="mt-8 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-200 mb-4 text-center">Retrouvez-nous sur les réseaux sociaux</h3>
            <div className="flex space-x-8 justify-center">

              {/* TikTok */}
              <motion.a
                href="https://www.tiktok.com/@toncompte"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ boxShadow: "0 4px 24px rgba(0,0,0,0.12)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, delay: 0.1 }}
              >
                <motion.span
                  className="inline-block w-12 h-12 bg-white rounded-full flex items-center justify-center shadow"
                  whileHover={{ boxShadow: "0 6px 24px rgba(0,0,0,0.18)" }}
                  transition={{ duration: 0.12 }}
                >
                  <motion.svg
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7"
                    initial={{ fill: '#000' }}
                    whileTap={{ fill: '#fff' }}
                    transition={{ duration: 0.12 }}
                  >
                    <path d="M34 8c0 7.732 6.268 14 14 14v8c-7.732 0-14-6.268-14-14V8h-8v24a6 6 0 1 1-6-6h2v-8h-2a14 14 0 1 0 14 14V8h8z" />
                  </motion.svg>
                </motion.span>
              </motion.a>

              {/* Facebook */}
              <motion.a
                href="https://www.facebook.com/toncompte"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ boxShadow: "0 4px 24px #1877F322" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, delay: 0.2 }}
              >
                <motion.span
                  className="inline-block w-12 h-12 bg-white rounded-full flex items-center justify-center shadow"
                  whileHover={{ boxShadow: "0 6px 24px #1877F322" }}
                  transition={{ duration: 0.12 }}
                >
                  <motion.svg
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7"
                    initial={{ fill: '#000' }}
                    whileTap={{ fill: '#fff' }}
                    transition={{ duration: 0.12 }}
                  >
                    <path d="M24 4C12.954 4 4 12.954 4 24c0 10.016 7.372 18.29 17 19.75V30h-5v-6h5v-4.5c0-5.07 3.07-7.5 7.5-7.5 2.13 0 4.37.38 4.37.38v5h-2.46c-2.43 0-3.19 1.51-3.19 3.06V24h5.42l-.87 6h-4.55v13.75C36.628 42.29 44 34.016 44 24c0-11.046-8.954-20-20-20z" />
                  </motion.svg>
                </motion.span>
              </motion.a>

              {/* WhatsApp */}
              <motion.a
                href="https://wa.me/213770123456"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ boxShadow: "0 4px 24px #25D36622" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, delay: 0.3 }}
              >
                <motion.span
                  className="inline-block w-12 h-12 bg-white rounded-full flex items-center justify-center shadow"
                  whileHover={{ boxShadow: "0 6px 24px #25D36622" }}
                  transition={{ duration: 0.12 }}
                >
                  <motion.svg
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7"
                    initial={{ fill: '#000' }}
                    whileTap={{ fill: '#fff' }}
                    transition={{ duration: 0.12 }}
                  >
                    <path d="M24 4C12.954 4 4 12.954 4 24c0 4.02 1.18 7.77 3.22 10.97L4 44l9.27-3.03A19.93 19.93 0 0 0 24 44c11.046 0 20-8.954 20-20S35.046 4 24 4zm0 36c-3.44 0-6.7-.93-9.5-2.68l-.68-.41-5.5 1.8 1.83-5.36-.44-.7A15.93 15.93 0 1 1 24 40zm8.07-11.25c-.13-.22-.47-.35-.98-.6-.52-.26-3.07-1.52-3.54-1.7-.47-.17-.81-.26-1.15.26-.34.52-1.32 1.7-1.62 2.05-.3.35-.6.39-1.12.13-.52-.26-2.2-.81-4.19-2.58-1.55-1.38-2.6-3.08-2.91-3.6-.3-.52-.03-.8.23-1.06.24-.24.52-.61.78-.92.26-.31.34-.53.52-.87.17-.35.09-.65-.04-.91-.13-.26-1.15-2.77-1.58-3.8-.42-1.03-.85-.89-1.15-.91-.3-.02-.65-.02-1.01-.02-.35 0-.91.13-1.39.65-.48.52-1.83 1.79-1.83 4.36 0 2.57 1.87 5.06 2.13 5.41.26.35 3.68 5.63 9.02 7.67 1.26.43 2.24.68 3.01.87.63.16 1.2.14 1.65.09.5-.05 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24z" />
                  </motion.svg>
                </motion.span>
              </motion.a>

            </div>
          </div>

          {/* Bureaux */}
          <div className="mt-4 w-full">
            <h3 className="text-lg font-bold text-gray-200 mb-2 text-center">Nos bureaux</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { ville: "Oran", src: "https://www.google.com/maps?q=P936+J5+Oran&output=embed" },
                { ville: "Alger", src: "https://www.google.com/maps?q=P3GW+3P+Kouba,+Alger&output=embed" },
                { ville: "Constantine", src: "https://www.google.com/maps?q=7H8F+392,+Constantine&output=embed" },
              ].map(({ ville, src }) => (
                <div key={ville} className=" rounded-xl shadow p-4 flex flex-col items-center">
                  <span className="text-base font-bold text-gray-100 mb-2">{ville}</span>
                  <iframe
                    src={src}
                    width="100%"
                    height="200"
                    style={{ border: 0, borderRadius: '12px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={ville}
                  ></iframe>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
