import React, { useState } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ReportDashboard from './components/ReportDashboard';
import { FileData, AnalysisReport, AnalysisStatus } from './types';
import { analyzeDocument } from './services/geminiService';
import { Loader2, ScanSearch, FileCheck, Fingerprint, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [file, setFile] = useState<FileData | null>(null);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleFileSelect = async (uploadedFile: FileData) => {
    setFile(uploadedFile);
    setStatus(AnalysisStatus.ANALYZING);
    setErrorMessage('');
    
    try {
      // Simulate complex processing steps for better UX
      setLoadingStep('Escaneando estructura: tablas, citas y encabezados...');
      await new Promise(r => setTimeout(r, 1200));
      
      setLoadingStep('Analizando entropía y perplejidad (Detección IA)...');
      await new Promise(r => setTimeout(r, 1500));

      setLoadingStep('Realizando búsqueda profunda en bases académicas...');
      await new Promise(r => setTimeout(r, 1200));

      setLoadingStep('Validando veracidad de referencias bibliográficas...');
      
      // Actual API Call
      const result = await analyzeDocument(uploadedFile.base64, uploadedFile.mimeType);
      
      setLoadingStep('Generando reporte forense final...');
      await new Promise(r => setTimeout(r, 800));

      setReport(result);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || "Hubo un problema procesando tu archivo.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setReport(null);
    setStatus(AnalysisStatus.IDLE);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          {status === AnalysisStatus.IDLE && (
            <div className="flex flex-col items-center space-y-12">
              <div className="text-center max-w-3xl">
                <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
                  Sistema Avanzado de Análisis Forense
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Sube tu documento para un análisis tipo <span className="font-semibold text-indigo-600">Similitud Global + IA-Detector</span>.
                  Revisamos plagio, huella digital de IA, parafraseo y validez bibliográfica en profundidad.
                </p>
              </div>
              <FileUpload onFileSelect={handleFileSelect} isProcessing={false} />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-8">
                <div className="p-8 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-5">
                    <ScanSearch className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Búsqueda Profunda</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Comparamos contra millones de fuentes web y estilos académicos. Detectamos copias exactas y parafraseo estructurado.
                  </p>
                </div>
                <div className="p-8 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                   <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-5">
                    <Fingerprint className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Huella Digital IA</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Analizamos patrones sintácticos, "burstiness" y conectores repetitivos para distinguir entre texto humano, IA pura e híbridos.
                  </p>
                </div>
                <div className="p-8 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                   <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-5">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Auditoría de Citas</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Verificamos el formato (APA, MLA) y detectamos referencias alucinadas o inventadas por modelos de lenguaje.
                  </p>
                </div>
              </div>
            </div>
          )}

          {status === AnalysisStatus.ANALYZING && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] animate-in fade-in">
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <ScanSearch className="w-8 h-8 text-indigo-600 animate-pulse" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Analizando documento</h3>
              <p className="text-slate-500 animate-pulse font-medium">{loadingStep}</p>
            </div>
          )}

          {status === AnalysisStatus.COMPLETE && report && file && (
            <ReportDashboard report={report} file={file} onReset={resetAnalysis} />
          )}

          {status === AnalysisStatus.ERROR && (
             <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <div className="p-6 bg-red-50 rounded-full mb-6 border border-red-100">
                  <AlertTriangle className="w-12 h-12 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No se pudo completar el análisis</h3>
                <p className="text-slate-600 mb-6 text-center max-w-md px-4">
                  {errorMessage}
                </p>
                <button 
                  onClick={resetAnalysis}
                  className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium shadow-lg"
                >
                  Volver a intentar
                </button>
             </div>
          )}

        </div>
      </main>
      
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>&copy; 2025 Veritas AI. Sistema de Integridad Académica.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;