import React, { useState } from 'react';
import PdfUploader from './components/PdfUploader';
import TextDisplay from './components/TextDisplay';
import VoiceControls from './components/VoiceControls';
import { stopSpeech } from './utils/speech';

function App() {
  const [extractedText, setExtractedText] = useState("");
  const [activeText, setActiveText] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTextExtracted = (text) => {
    stopSpeech();
    setExtractedText(text);
    setActiveText("");
    setIsPlaying(false);
  };

  const handleParagraphClick = (paragraph) => {
    const selection = window.getSelection().toString().trim();
    if (selection.length > 0 && paragraph.includes(selection)) {
      return; 
    }
    stopSpeech();
    setActiveText(paragraph);
    setIsPlaying(false);
  };

  const handleTextSelect = (selectedText) => {
    stopSpeech();
    setActiveText(selectedText);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 bg-[#f4f1ea] font-sans selection:bg-amber-200">
      <div className="max-w-4xl w-full px-4 flex flex-col items-center">
        <div className="text-center mb-10">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight text-[#4a3525] drop-shadow-md">
            Манас: Көп үндүүлүк
            </h1>
            <p className="text-xl text-[#7e6b5a] font-medium italic border-b-2 border-amber-300 inline-block pb-2">
            Эпосту AI аркылуу интеллектуалдык окуу
            </p>
        </div>
        
        <PdfUploader onTextExtracted={handleTextExtracted} />
        
        {activeText && (
          <VoiceControls 
            text={activeText} 
            onPlayingStateChange={setIsPlaying}
          />
        )}
        
        <TextDisplay 
            text={extractedText} 
            activeText={activeText} 
            onParagraphClick={handleParagraphClick} 
            onTextSelect={handleTextSelect}
        />
      </div>
    </div>
  );
}

export default App;
