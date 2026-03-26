import React, { useEffect } from 'react';

const TextDisplay = ({ text, activeText, onParagraphClick, onTextSelect }) => {
  if (!text) return null;

  const paragraphs = text.split(/\n+/).map(p => p.trim()).filter(p => p.length > 5);

  useEffect(() => {
    const handleMouseUp = () => {
      const selection = window.getSelection();
      const selectedText = selection.toString().trim();
      
      if (selectedText.length > 0) {
        onTextSelect(selectedText);
      }
    };
    
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [onTextSelect]);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full text-left border border-gray-100 relative animate-fade-in pb-10">
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-700 text-white px-8 py-2 rounded-full font-bold shadow-md tracking-wider">
        ЭПОСТУН ТЕКСТИ
      </div>
      
      <div className="mb-6 text-center mt-6">
        <span className="bg-amber-100 text-amber-900 text-sm py-2 px-6 rounded-full border border-amber-300 shadow-sm inline-flex items-center">
            <svg className="w-5 h-5 mr-2 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path></svg>
            Абзацты басыңыз же үн үчүн каалаган сөздү чычкан менен белгилеңиз!
        </span>
      </div>

      <div className="max-h-[500px] overflow-y-auto p-6 md:p-10 bg-[#fdfbf7] rounded-xl border-t-2 border-amber-100 shadow-inner custom-scrollbar relative">
        <div className="text-gray-800 leading-[2.2] text-xl font-serif text-justify">
          {paragraphs.map((para, idx) => {
            const isActive = activeText === para;
            return (
              <p 
                key={idx} 
                onClick={() => onParagraphClick(para)}
                className={`mb-6 cursor-pointer transition-all duration-300 p-4 rounded-xl relative
                  ${isActive 
                    ? 'bg-amber-200 shadow-md transform scale-[1.01] border-l-8 border-amber-600 font-medium' 
                    : 'hover:bg-amber-100 border-l-8 border-transparent hover:border-amber-300'}`}
              >
                {isActive && (
                    <span className="absolute -left-3 top-1/2 transform -translate-y-1/2 bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                        <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>
                    </span>
                )}
                {para}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TextDisplay;
