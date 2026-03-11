/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PredictionForm } from './components/PredictionForm';
import { ResultDisplay } from './components/ResultDisplay';
import { predictHousePrice } from './services/geminiService';
import { HouseInputs, PredictionResult } from './types';
import { Building2, History, LayoutDashboard, Settings, Info, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<PredictionResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handlePredict = async (inputs: HouseInputs) => {
    setIsLoading(true);
    setError(null);
    try {
      const prediction = await predictHousePrice(inputs);
      setResult(prediction);
    } catch (err) {
      console.error(err);
      setError('Failed to generate prediction. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Sidebar - Desktop */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col z-20">
        <div className="p-6 flex items-center gap-3 border-bottom border-slate-100">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <Building2 size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">GeoPrice AI</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Analytics Engine</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-indigo-600 bg-indigo-50 rounded-xl font-medium transition-all">
            <LayoutDashboard size={20} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all">
            <History size={20} /> History
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all">
            <Settings size={20} /> Model Config
          </a>
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">System Status</p>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              AI Model Online
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-2">
              <span>Real Estate</span>
              <ChevronRight size={14} />
              <span className="text-indigo-600">Price Prediction</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">House Price Prediction</h2>
            <p className="text-slate-500 mt-1">Analyze property value using geospatial features and market data.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg transition-all">
              <Info size={20} />
            </button>
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              v1.2.4-stable
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="xl:col-span-5 space-y-6">
            <PredictionForm onSubmit={handlePredict} isLoading={isLoading} />
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm flex items-start gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center shrink-0">!</div>
                {error}
              </motion.div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {result ? (
                <ResultDisplay key="result" result={result} />
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-12"
                >
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <LayoutDashboard size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800">No Prediction Generated</h3>
                  <p className="text-slate-500 max-w-xs mt-2">
                    Enter the property details on the left to see AI-powered valuation and geospatial insights.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
