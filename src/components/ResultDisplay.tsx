import React from 'react';
import { PredictionResult } from '../types';
import { TrendingUp, ShieldCheck, Map, Info, IndianRupee, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ResultDisplayProps {
  result: PredictionResult;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'High': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Low': return 'text-rose-600 bg-rose-50 border-rose-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Price Card */}
        <div className="md:col-span-2 bg-indigo-600 rounded-2xl p-8 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-indigo-100 text-sm font-medium uppercase tracking-wider">Predicted Market Value</p>
                <h2 className="text-4xl font-bold mt-1">{formatCurrency(result.predictedPrice)}</h2>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryColor(result.priceCategory)} bg-white/10 border-white/20 text-white`}>
                {result.priceCategory} Demand
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-indigo-100 text-sm">
              <div className="flex items-center gap-1">
                <TrendingUp size={16} />
                Range: {formatCurrency(result.priceRange.min)} - {formatCurrency(result.priceRange.max)}
              </div>
              <div className="flex items-center gap-1">
                <ShieldCheck size={16} />
                Confidence: {(result.confidenceScore * 100).toFixed(0)}%
              </div>
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        {/* Demand Score Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Location Demand</p>
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-slate-100"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={251.2}
                strokeDashoffset={251.2 * (1 - result.locationDemandScore)}
                className="text-indigo-600 transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute text-2xl font-bold text-slate-800">
              {(result.locationDemandScore * 100).toFixed(0)}
            </span>
          </div>
          <p className="mt-2 text-sm font-medium text-slate-600">Desirability Index</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Key Factors */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertCircle size={18} className="text-indigo-600" /> Key Influencing Factors
          </h3>
          <ul className="space-y-3">
            {result.keyFactors.map((factor, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                {factor}
              </li>
            ))}
          </ul>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Info size={18} className="text-indigo-600" /> Market Insights
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed italic">
            "{result.insights}"
          </p>
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2 text-xs text-slate-400">
            <Map size={14} /> Geospatial analysis based on proximity to 4 key hubs.
          </div>
        </div>
      </div>
    </motion.div>
  );
};
