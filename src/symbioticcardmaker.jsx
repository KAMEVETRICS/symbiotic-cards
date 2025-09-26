import { useState, useRef } from "react";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import logo from "./symbiotic.png";

export default function SymbioticCard() {
  const [image, setImage] = useState(null);
  const cardRef = useRef(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;

    const canvas = await html2canvas(cardRef.current, {
      backgroundColor: null,
    });
    const link = document.createElement("a");
    link.download = "symbiotic_card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="min-h-screen bg-black text-green-400 flex flex-col items-center justify-center font-mono p-6 relative">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-black to-green-950/40 blur-3xl" />

      {/* Header */}
      <div className="relative z-10 text-center mb-8">
        <img
          src={logo}
          alt="Symbiotic Logo"
          className="w-20 h-20 mx-auto mb-4 drop-shadow-[0_0_25px_rgba(204,255,0,0.6)]"
        />
        <h1 className="text-4xl font-bold text-[#ccff00]">Symbiotic Card</h1>
        <p className="text-[#ccff00]/80 mt-2">
          Upload your PFP to generate your Symbiotic card
        </p>
      </div>

      {/* Upload button */}
      <div className="relative z-10 mb-6">
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="block w-full text-sm text-green-300
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:text-sm file:font-semibold
            file:bg-green-700 file:text-black
            hover:file:bg-green-600
            cursor-pointer"
        />
      </div>

      {/* Card display */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 bg-[#ccff00] border border-[#ccff00] rounded-2xl shadow-[0_0_40px_rgba(204,255,0,0.7)] p-6 w-80 h-96 flex flex-col justify-between text-black"
      >
        {/* Shimmer panel */}
        <div className="relative flex-1 flex items-center justify-center bg-[#e6ff66] rounded-xl border border-[#a3cc00] overflow-hidden">
          {image ? (
            <img
              src={image}
              alt="Uploaded PFP"
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <p className="text-black/70 italic">Your PFP will appear here</p>
          )}

          {/* Glow shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent animate-pulse" />
        </div>

        {/* Thank you message */}
        <div className="text-center mt-4">
          <p className="text-black text-sm">
            Thank you for being part of the <span className="font-bold">Symbiotic</span> community 🌱
          </p>
        </div>
      </motion.div>

      {/* Download button */}
      {image && (
        <button
          onClick={handleDownload}
          className="relative z-10 mt-6 px-6 py-2 rounded-lg bg-[#ccff00] text-black font-semibold hover:bg-[#b8e600] transition shadow-[0_0_20px_rgba(204,255,0,0.6)]"
        >
          Download Card
        </button>
      )}
    </div>
  );
}
