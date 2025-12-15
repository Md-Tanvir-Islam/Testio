import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          আপনার পেশাগত সাফল্যে <br/> আমরাই সেরা সঙ্গী!
        </h2>
        <p className="text-xl text-gray-800/80 mb-10 max-w-2xl mx-auto font-medium">
          একটু সময় দিন, আর দেখুন আপনার কেরিয়ার কিভাবে দ্রুত গতিতে এগিয়ে যায়।
        </p>
        <a 
          href="#contact" 
          className="inline-block bg-gray-900 text-white hover:bg-black font-bold py-4 px-10 rounded-xl shadow-2xl transition duration-300 transform hover:scale-105"
        >
          বিনামূল্যে পরামর্শ নিন
        </a>
      </div>
    </section>
  );
};

export default CTA;
