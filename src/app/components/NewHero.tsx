import logo from "/logo.png";

import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function NewHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle background gradient - barely visible */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-white to-slate-50/30"></div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-slate-900/10 to-slate-900/30"></div>
      
      {/* Subtle tech pattern background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>
      
      <div className="relative px-6 py-12 md:py-16 max-w-7xl mx-auto">
        {/* Logo and Navigation */}
        <div className="mb-16 md:mb-20 flex items-center justify-between">
          <img src={logo} alt="DigiDataSense" className="h-16 md:h-20 lg:h-24" />
          <Link
            to="/apac-revenue"
            className="inline-flex items-center px-6 py-3 text-sm md:text-base text-slate-700 bg-white border-2 border-slate-300 rounded-lg hover:border-primary hover:text-primary transition-all duration-200 whitespace-nowrap"
          >
            APAC Revenue Accelerator
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Hero Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-slate-900">
                Your MarTech Stack Is Live.{" "}
                <span className="text-primary">Your Revenue Results Are Not.</span>
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-slate-700 leading-relaxed max-w-2xl">
                Most marketing and technology teams are not short on tools.
                They are short on revenue signal, system alignment, and execution clarity.
              </p>
              
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                DigiDataSense fixes how marketing, sales, and customer systems actually work together to produce measurable commercial outcomes.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://cal.com/zuberm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-lg hover:bg-red-700 transition-all duration-200 shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 text-base md:text-lg whitespace-nowrap"
              >
                Review Your MarTech Stack
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 border-2 border-slate-300 rounded-lg hover:border-slate-400 transition-all duration-200 text-base md:text-lg whitespace-nowrap"
              >
                How We Work
              </a>
            </div>
          </div>
          
          {/* System Architecture Visual */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-square bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-10 md:p-14 shadow-2xl border-2 border-slate-600/50">
              {/* Background grid for tech feel */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ffffff" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#hero-grid)" />
                </svg>
              </div>
              
              {/* Signal flow visualization */}
              <div className="relative h-full flex flex-col justify-between">
                {/* Top row - CRM, CDP, MA */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { 
                      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
                      label: "CRM"
                    },
                    {
                      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />,
                      label: "CDP"
                    },
                    {
                      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />,
                      label: "MA"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      className="flex flex-col items-center space-y-2"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    >
                      <motion.div 
                        className="w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center"
                        style={{ borderWidth: '1px', borderColor: 'rgb(71, 85, 105)' }}
                        whileHover={{ scale: 1.1, borderColor: 'rgb(148, 163, 184)' }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <svg className="w-7 h-7 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {item.icon}
                        </svg>
                      </motion.div>
                      <span className="text-xs text-slate-400 font-medium">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
                
                {/* Connecting arrows down */}
                <motion.div 
                  className="flex justify-center -my-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  <div className="flex flex-col items-center">
                    <motion.div 
                      className="h-8 w-px bg-gradient-to-b from-red-500 to-red-600"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.4, delay: 1 }}
                    ></motion.div>
                    <motion.svg 
                      className="w-4 h-4 text-red-500" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 1.2 }}
                    >
                      <path d="M7 10l5 5 5-5z"/>
                    </motion.svg>
                  </div>
                </motion.div>
                
                {/* Center node - Revenue Flow */}
                <motion.div 
                  className="flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.3, type: "spring", stiffness: 200 }}
                >
                  <div className="relative">
                    <motion.div 
                      className="w-24 h-24 bg-gradient-to-br from-red-600 via-red-500 to-red-600 rounded-xl flex items-center justify-center border-2 border-red-400 relative overflow-hidden"
                      style={{ boxShadow: "0 25px 50px -12px rgba(239, 68, 68, 0.5)" }}
                      animate={{ 
                        boxShadow: [
                          "0 25px 50px -12px rgba(239, 68, 68, 0.5)",
                          "0 25px 50px -12px rgba(239, 68, 68, 0.8)",
                          "0 25px 50px -12px rgba(239, 68, 68, 0.5)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="absolute inset-0 bg-red-400 rounded-xl animate-pulse opacity-30"></div>
                      <div className="relative z-10 text-center">
                        <motion.svg 
                          className="w-12 h-12 text-white mx-auto mb-1" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                          animate={{ 
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </motion.svg>
                        <div className="text-white text-xs font-bold">Revenue</div>
                      </div>
                    </motion.div>
                    {/* Glow effect */}
                    <motion.div 
                      className="absolute inset-0 bg-red-500 rounded-xl blur-xl opacity-40 -z-10"
                      animate={{ 
                        opacity: [0.4, 0.6, 0.4],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    ></motion.div>
                  </div>
                </motion.div>
                
                {/* Connecting arrows down */}
                <motion.div 
                  className="flex justify-center -my-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                >
                  <div className="flex flex-col items-center">
                    <motion.svg 
                      className="w-4 h-4 text-red-500" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 1.6 }}
                    >
                      <path d="M7 10l5 5 5-5z"/>
                    </motion.svg>
                    <motion.div 
                      className="h-8 w-px bg-gradient-to-b from-red-600 to-red-500"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.4, delay: 1.7 }}
                    ></motion.div>
                  </div>
                </motion.div>
                
                {/* Bottom row - Outcome */}
                <motion.div 
                  className="flex justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.9 }}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <motion.div 
                      className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center shadow-xl"
                      style={{ borderWidth: '2px', borderColor: 'rgb(71, 85, 105)' }}
                      whileHover={{ scale: 1.1, borderColor: 'rgb(148, 163, 184)' }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </motion.div>
                    <span className="text-sm text-white font-medium">Measurable Growth</span>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-slate-900/30 rounded-2xl -z-10 blur-3xl opacity-60"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}