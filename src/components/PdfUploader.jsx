import React, { useRef, useState } from 'react';
import { getPdfInfo, extractTextFromPdf } from '../utils/pdfParser';

const PdfUploader = ({ onTextExtracted }) => {
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [totalPages, setTotalPages] = useState(0);
  const [startPage, setStartPage] = useState(1);
  const [endPage, setEndPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setLoading(true);
      setError(null);
      try {
        const info = await getPdfInfo(selectedFile);
        setTotalPages(info.totalPages);
        setStartPage(1);
        setEndPage(Math.min(10, info.totalPages));
      } catch (err) {
        setError("Файлды окуу катасы. Бул туура PDF экенин текшериңиз.");
      }
      setLoading(false);
    } else if (selectedFile) {
        setError("Сураныч, PDF форматын тандаңыз.");
    }
  };

  const handleExtract = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await extractTextFromPdf(file, parseInt(startPage), parseInt(endPage));
      onTextExtracted(data.text);
    } catch (err) {
      setError(err.message || "Текстти алууда ката кетти. Башка диапазонду байкап көрүңүз.");
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-amber-600 w-full mb-8">
      {!file ? (
        <div 
          className="border-2 border-dashed border-gray-300 rounded-xl p-10 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 hover:border-amber-400 transition-all duration-300"
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="application/pdf"
          />
          <svg className="w-14 h-14 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
          <button className="bg-amber-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md pointer-events-none">
            PDF жүктөө үчүн басыңыз
          </button>
          <p className="mt-3 text-sm text-gray-500">Окууну баштоо үчүн Манас китебин жүктөңүз</p>
          {error && <p className="mt-4 text-red-500 font-medium">{error}</p>}
        </div>
      ) : (
        <div className="flex flex-col items-center animate-fade-in">
            <h3 className="text-xl font-bold text-gray-800 mb-2 break-all">{file.name}</h3>
            <p className="text-slate-600 mb-6 bg-slate-100 px-4 py-1 rounded-full text-sm">Бардык барактар: <b>{totalPages}</b></p>
            
            <div className="flex items-center space-x-6 mb-8 bg-amber-50 p-4 rounded-xl border border-amber-200">
                <div className="flex flex-col items-center">
                    <label className="text-sm font-semibold text-amber-900 mb-2">Баштоо (барак)</label>
                    <input type="number" min="1" max={totalPages} value={startPage} onChange={(e) => setStartPage(e.target.value)} className="border-2 border-amber-300 rounded-lg p-2 w-24 text-center text-lg font-bold focus:outline-none focus:border-amber-600" />
                </div>
                <div className="text-amber-400 font-bold text-2xl">-</div>
                <div className="flex flex-col items-center">
                    <label className="text-sm font-semibold text-amber-900 mb-2">Аяктоо (барак)</label>
                    <input type="number" min="1" max={totalPages} value={endPage} onChange={(e) => setEndPage(e.target.value)} className="border-2 border-amber-300 rounded-lg p-2 w-24 text-center text-lg font-bold focus:outline-none focus:border-amber-600" />
                </div>
            </div>

            {error && <p className="mb-4 text-red-600 font-medium px-4 py-2 bg-red-50 rounded text-center max-w-md">{error}</p>}

            <button 
              onClick={handleExtract}
              disabled={loading}
              className={`font-bold py-3 px-10 rounded-xl transition-all shadow-lg text-white text-lg ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:scale-105'}`}
            >
              {loading ? 'Барактар окулууда...' : 'Текстти алуу'}
            </button>
            <button 
                onClick={() => { setFile(null); onTextExtracted(''); }} 
                className="mt-6 text-sm text-gray-400 hover:text-gray-600 underline"
            >
                ✕ Башка файл тандоо
            </button>
        </div>
      )}
    </div>
  );
};

export default PdfUploader;
