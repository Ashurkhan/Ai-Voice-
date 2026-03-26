import React, { useState, useEffect } from 'react';
import { playTextElevenLabs, pauseSpeech, resumeSpeech, stopSpeech } from '../utils/speech';

// Самые надежные 100% бесплатные голоса (без Rachel)
const standardVoices = [
  { voice_id: "pNInz6obpgDQGcFmaJgB", name: "Манас / Баатыр (Adam)" },
  { voice_id: "tx3xeV01P0X9u1qv2iQ5", name: "Манасчы / Жомокчу (Josh)" },
  { voice_id: "ErXwobaYiN019PkySvjV", name: "Жаш бала / Жаш манасчы (Antoni)" },
  
  // Добавляем 100% бесплатные женские голоса на выбор
  { voice_id: "Xb7hH8MSUJpSbSDYk0k2", name: "Аял үнү (Alice)" },
  { voice_id: "AZnzlk1XvdvUeBnXmlld", name: "Аял үнү (Domi) - Эмоционалдуу" },
  { voice_id: "XrExE9yKIg1WjnnRuXN8", name: "Аял үнү (Matilda) - Жумшак" },
  
  { voice_id: "pqHfZKP75CvOlQylNhV4", name: "Карыган даанышман (Bill)" },
  { voice_id: "nPczCjzI2devNBz1zQrb", name: "Эпикалык баяндоочу (Brian)" },
  { voice_id: "2EiwWnXFnvU5JabPnv8n", name: "Катуу жоокер (Clyde)" },
  { voice_id: "29vD33N1CtxCmqQRPOHJ", name: "Тез кабарчы (Drew)" },
  { voice_id: "VR6AewLTigWG4xSOukaG", name: "Олуттуу үндүү (Arnold)" }
];

const VoiceControls = ({ text, onPlayingStateChange }) => {
  const [apiKey, setApiKey] = useState(localStorage.getItem('elevenlabs_key') || '');
  const [selectedVoiceId, setSelectedVoiceId] = useState(standardVoices[0].voice_id);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
        stopSpeech();
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    setIsPlaying(false);
    setIsPaused(false);
    if (onPlayingStateChange) {
        onPlayingStateChange(false);
    }
  }, [text]);

  const handleKeyChange = (e) => {
    const key = e.target.value;
    setApiKey(key);
    localStorage.setItem('elevenlabs_key', key);
    setError(''); 
  };

  const handlePlay = async () => {
    const cleanKey = apiKey.trim();
    if (!cleanKey) {
        setError("Сураныч, ElevenLabs API ачкычын киргизиңиз");
        return;
    }
    if (!selectedVoiceId) {
        setError("Сураныч, үндү тандаңыз");
        return;
    }

    if (isPaused) {
      resumeSpeech();
      setIsPaused(false);
      onPlayingStateChange(true);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
        await playTextElevenLabs(
            text, 
            selectedVoiceId, 
            cleanKey,
            () => {
                setIsPlaying(true);
                setIsPaused(false);
                onPlayingStateChange(true);
                setLoading(false);
            },
            () => {
                setIsPlaying(false);
                setIsPaused(false);
                onPlayingStateChange(false);
            }
        );
    } catch (err) {
        setError(err.message);
        setLoading(false);
    }
  };

  const handlePause = () => {
    pauseSpeech();
    setIsPaused(true);
    onPlayingStateChange(false);
  };

  const handleStop = () => {
    stopSpeech();
    setIsPlaying(false);
    setIsPaused(false);
    onPlayingStateChange(false);
  };

  if (!text) return null;

  return (
    <div className="bg-amber-50 p-8 rounded-2xl shadow-lg border border-amber-200 w-full animate-fade-in relative overflow-hidden mb-8">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-amber-600 to-amber-400"></div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-6">
          <h3 className="text-2xl font-bold text-amber-900 drop-shadow-sm">Аудио (AI)</h3>
          
          <div className="w-full md:w-auto flex flex-col gap-3">
              <input 
                type="password" 
                placeholder="ElevenLabs API ачкычы (API Key)" 
                value={apiKey}
                onChange={handleKeyChange}
                autoComplete="off"
                className="border-2 border-amber-300 rounded-lg p-3 w-full md:w-[350px] outline-none focus:border-amber-600 text-sm shadow-sm"
              />
              
              <select 
                value={selectedVoiceId} 
                onChange={(e) => setSelectedVoiceId(e.target.value)}
                className="border-2 border-amber-300 rounded-lg p-3 w-full md:w-[350px] outline-none focus:border-amber-600 text-sm font-semibold shadow-sm bg-white cursor-pointer"
              >
                  {standardVoices.map(v => (
                      <option key={v.voice_id} value={v.voice_id}>
                          🎙️ {v.name}
                      </option>
                  ))}
              </select>
          </div>
      </div>
      
      <div className="mb-6 bg-white p-4 rounded-xl border border-amber-100 shadow-inner">
         <span className="text-xs font-bold text-amber-600 block mb-2 uppercase tracking-wide">Азыр окулуп жатат:</span>
         <p className="text-lg text-gray-800 italic font-medium">"{text.length > 150 ? text.substring(0, 150) + '...' : text}"</p>
      </div>

      {error && (
        <div className="mb-6 bg-red-100 text-red-700 p-4 rounded-lg border border-red-300 w-full text-center font-bold shadow-sm">
            {error}
        </div>
      )}

      <div className="flex flex-wrap gap-4 items-center justify-center">
        {!isPlaying || isPaused ? (
          <button 
            onClick={handlePlay} 
            disabled={loading}
            className={`font-bold py-4 px-10 rounded-full shadow-lg flex items-center transition-transform text-lg text-white ${loading ? 'bg-amber-400 cursor-wait' : 'bg-green-600 hover:bg-green-700 hover:scale-105'}`}
          >
            {loading ? 'Генерация...' : (isPaused ? 'Улантуу (Resume)' : 'Тандалганды угуу (Play)')}
          </button>
        ) : (
          <button onClick={handlePause} className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-10 rounded-full shadow-lg flex items-center transition-transform hover:scale-105 text-lg">
            Тыным (Pause)
          </button>
        )}
        
        <button onClick={handleStop} disabled={!isPlaying && !isPaused} className={`font-bold py-4 px-10 rounded-full shadow-lg flex items-center transition-all text-lg ${isPlaying || isPaused ? 'bg-red-600 hover:bg-red-700 text-white hover:scale-105' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
            Токтотуу (Stop)
        </button>
      </div>
    </div>
  );
};

export default VoiceControls;
