import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-gray-50 relative">
      {/* Decor */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">আমাদের সাশ্রয়ী মূল্য নির্ধারণ</h2>
          <p className="text-xl text-gray-600">
            আপনার প্রয়োজন অনুসারে সেরা প্যাকেজটি বেছে নিন। আমরা বিশ্বাস করি গুণগত মান সাধ্যের মধ্যেই থাকা উচিত।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 sm:p-10 transition-all duration-300 ${
                plan.isPopular 
                  ? 'bg-white border-2 border-primary shadow-2xl scale-100 lg:scale-105 z-10' 
                  : 'bg-white/50 border border-gray-200 shadow-xl'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide shadow-md">
                  জনপ্রিয় অফার
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-gray-500 uppercase tracking-wider mb-4">{plan.title}</h3>
                <div className="flex items-center justify-center mb-4">
                   {plan.originalPrice && (
                    <span className="text-2xl text-red-400 line-through mr-3 font-semibold">৳{plan.originalPrice}</span>
                  )}
                  {plan.price !== 'আলোচনা সাপেক্ষে' ? (
                     <span className="text-5xl sm:text-6xl font-black text-gray-900">
                      ৳{plan.price}
                    </span>
                  ) : (
                    <span className="text-3xl sm:text-4xl font-black text-gray-900">
                      আলোচনা সাপেক্ষে
                    </span>
                  )}
                </div>
                <p className="text-gray-600 font-medium">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className={`flex items-start ${!feature.included ? 'text-gray-400' : 'text-gray-700'}`}>
                    {feature.included ? (
                      <Check className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${plan.isPopular ? 'text-primary' : 'text-green-500'}`} />
                    ) : (
                      <X className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-gray-300" />
                    )}
                    <span className="font-medium">{feature.text}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact"
                className={`block w-full text-center py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg ${
                  plan.isPopular 
                    ? 'bg-gray-900 text-white hover:bg-black hover:shadow-gray-900/25' 
                    : 'bg-primary text-gray-900 hover:bg-primary-hover hover:shadow-primary/30'
                }`}
              >
                {plan.buttonText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
