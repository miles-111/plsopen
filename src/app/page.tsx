"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ValentineProject() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  
  const yesButtonSize = noCount * 20 + 16; 

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No", 
      "luh cinlick mo talaga no?", 
      "sure ka na ba?", 
      "pag-isipan mo muna huy", 
      "huy nakakasakit na ha!!", 
      "why noooo:((", 
      "luh kawawa ako!!", 
      "luh sino yan kawawa", 
      "ako po si miles kinakawawa ni mary kasi ayaw mag yes", 
      "luh gagu no parin talaga?",
      "papabarang kita",
      "luh no parin?? kawawa akoooo"
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  const handleYes = () => {
    setYesPressed(true);
    const scalar = 2;
    const heart = confetti.shapeFromText({ text: '❤️', scalar });
    confetti({
      shapes: [heart],
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ff1493']
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fff5f5] p-4 text-center">
      {yesPressed ? (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="space-y-4">
          <img 
            src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3anpvcHpidXVnOWd0djBpa29ydjRpejNsOTM2Mmt1bjByMmlxZG10NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PfPgPP9VX3m5O05sba/giphy.gif" 
            alt="Celebrating Bears"
            className="rounded-lg shadow-xl mx-auto w-64"
          />
          <h1 className="text-4xl font-bold text-rose-600 uppercase">
            SABI KO NA GUSTO MO TALAGA AKO EH!!!
          </h1>
        </motion.div>
      ) : (
        <>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <img 
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGgyenBidGVrczMxczEybXhpeWY5eHpqc2FjdGZndXAydjJ0NHhudiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/901mxGLGQN2PyCQpoc/giphy.gif" 
              alt="Cute Valentine Gift"
              className="w-64 h-64 rounded-2xl shadow-lg mb-8 object-cover"
            />
          </motion.div>
          
          <h1 className="text-3xl font-bold text-rose-600 mb-8 font-serif">
            Will you be my Valentine?
          </h1>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handleYes}
              style={{ fontSize: yesButtonSize }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all"
            >
              Yes
            </button>
            
            <button
              onClick={handleNoClick}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2 px-6 rounded-full shadow-lg"
            >
              {getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}