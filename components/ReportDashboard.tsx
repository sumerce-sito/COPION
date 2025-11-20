import React from 'react';
import { AnalysisReport, FileData } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { FileText, BookOpen, AlertOctagon, Check, Download, RefreshCw, Library, Search } from 'lucide-react';
import { SECTION_TYPE_CONFIG } from '../constants';

interface ReportDashboardProps {
  report: AnalysisReport;
  file: FileData;
  onReset: () => void;
}

const ReportDashboard: React.FC<ReportDashboardProps> = ({ report, file, onReset }) => {
  
  const aiData = [
    { name: 'Probabilidad IA', value: report.aiProbability },
    { name: 'Humano', value: 100 - report.aiProbability },
  ];

  const simData = [
    { name: 'Similitud', value: report.similarityScore },
    { name: 'Original', value: 100 - report.similarityScore },
  ];

  const COLORS_AI = ['#7c3aed', '#e2e8f0']; // Violet for AI
  const COLORS_SIM = ['#dc2626', '#e2e8f0']; // Red for Plagiarism

  // Helper to count detected issues
  const suspiciousCount = report.sections.filter(s => s.type !== 'original').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4">
      
      {/* Top Bar: File Info & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-3 mb-1">
             <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
               Resultados del Análisis
             </h2>
             <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
               V.AI-SCAN
             </span>
          </div>
          <p className="text-slate-500">Archivo analizado: <span className="font-medium text-slate-700">{file.name}</span></p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Nuevo Análisis
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm transition-colors">
            <Download className="w-4 h-4" /> Informe PDF
          </button>
        </div>
      </div>

      {/* Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: AI Probability */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-purple-500"></div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            Probabilidad IA
          </h3>
          <div className="h-32 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={aiData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={55}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {aiData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS_AI[index % COLORS_AI.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-slate-900">{report.aiProbability}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 text-center mt-2">Detectado por análisis de patrones</p>
        </div>

        {/* Card 2: Similarity Score */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            Índice de Similitud
          </h3>
          <div className="h-32 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={simData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={55}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {simData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS_SIM[index % COLORS_SIM.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-slate-900">{report.similarityScore}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 text-center mt-2">Comparado con fuentes globales</p>
        </div>

        {/* Card 3: Verdict & Source Type */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-blue-500"></span>
             Perfil del Documento
          </h3>
          
          <div className="space-y-4">
             <div>
               <p className="text-xs text-slate-400 mb-1 uppercase">Clasificación de Fuente</p>
               <div className="flex flex-wrap gap-1.5">
                  {report.matchingSourceTypes && report.matchingSourceTypes.length > 0 ? (
                    report.matchingSourceTypes.map((type, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded border border-blue-100 text-xs font-semibold">
                        {type}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500 italic">No clasificado</span>
                  )}
               </div>
             </div>
             
             <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Estilos Detectados</p>
                <div className="flex flex-wrap gap-1.5">
                  {report.detectedStyles.map((style, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-100 text-slate-700 rounded border border-slate-200 text-xs font-medium">
                      {style}
                    </span>
                  ))}
                </div>
             </div>
          </div>
          
          <div className="mt-auto pt-4 border-t border-slate-100">
             <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 italic">
              "{report.overallVerdict}"
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Detailed Analysis */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Sections Analysis */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Search className="w-4 h-4 text-indigo-500" />
                Análisis Segmentado
              </h3>
              <span className="text-xs font-medium px-2 py-1 bg-white border border-slate-200 rounded-full text-slate-500">
                {report.sections.length} segmentos analizados
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {report.sections.map((section, idx) => {
                const config = SECTION_TYPE_CONFIG[section.type] || SECTION_TYPE_CONFIG.original;
                const Icon = config.icon;
                return (
                  <div key={idx} className={`p-6 transition-colors ${section.type !== 'original' ? 'bg-slate-50/30' : 'bg-white'}`}>
                    <div className="flex items-start justify-between mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide shadow-sm ${config.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {config.label}
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-1 bg-slate-200 rounded-full self-stretch flex-shrink-0"></div>
                      <div className="flex-1">
                         <blockquote className="text-slate-700 mb-3 font-serif text-base leading-relaxed">
                          "{section.textSnippet}..."
                        </blockquote>
                        <div className="flex items-start gap-2 text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
                          <div className="mt-0.5 min-w-4 h-4 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">i</div>
                          {section.explanation}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-slate-900 rounded-xl shadow-sm p-6 text-white">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400" /> Plan de Acción y Recomendaciones
            </h3>
            <div className="grid gap-3">
              {report.recommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                  <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-300 ring-1 ring-inset ring-indigo-500/50">
                    {idx + 1}
                  </span>
                  <span className="text-slate-200 text-sm leading-relaxed">{rec}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Citations & Stats */}
        <div className="space-y-8">
          
          {/* Citation Analysis */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Library className="w-4 h-4 text-indigo-500" />
                Auditoría de Bibliografía
              </h3>
            </div>
            <div className="p-6">
              <div className={`flex items-center gap-3 p-4 rounded-lg mb-5 border ${report.citationAnalysis.isValid ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                {report.citationAnalysis.isValid ? (
                  <div className="bg-emerald-100 p-2 rounded-full"><Check className="w-5 h-5" /></div>
                ) : (
                  <div className="bg-amber-100 p-2 rounded-full"><AlertOctagon className="w-5 h-5" /></div>
                )}
                <div>
                   <p className="font-bold text-sm">
                    {report.citationAnalysis.isValid ? 'Referencias Válidas' : 'Problemas Detectados'}
                  </p>
                   <p className="text-xs opacity-90 mt-0.5">
                    {report.citationAnalysis.isValid ? 'Formato y existencia verificados' : 'Inconsistencias o alucinaciones'}
                   </p>
                </div>
              </div>
              
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                {report.citationAnalysis.comments}
              </p>
              
              {report.citationAnalysis.suspiciousReferences.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-3 flex items-center gap-1">
                    <AlertOctagon className="w-3 h-3" /> Referencias Críticas
                  </p>
                  <ul className="space-y-2">
                    {report.citationAnalysis.suspiciousReferences.map((ref, i) => (
                      <li key={i} className="text-xs text-slate-700 bg-red-50 p-3 rounded border border-red-100 flex gap-2 items-start">
                        <span className="text-red-500 font-bold mt-0.5">×</span>
                        <span className="font-mono">{ref}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          {/* Distribution Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <h3 className="font-semibold text-slate-800 mb-6 text-sm uppercase tracking-wide">Distribución de Contenido</h3>
             <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { type: 'Original', val: 100 - Math.max(report.similarityScore, report.aiProbability), fill: '#10b981' },
                    { type: 'Similitud', val: report.similarityScore, fill: '#ef4444' },
                    { type: 'IA', val: report.aiProbability, fill: '#8b5cf6' },
                  ]}>
                    <XAxis dataKey="type" tick={{fontSize: 11, fill: '#64748b'}} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{fill: '#f1f5f9'}}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="val" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ReportDashboard;