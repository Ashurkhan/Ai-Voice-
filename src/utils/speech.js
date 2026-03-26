let currentAudio = null;

export const playTextElevenLabs = async (text, voiceId, apiKey, onStart, onEnd) => {
  if (!text || !apiKey || !voiceId) throw new Error("API ачкыч, үн же текст жок (Жок болсо баракты жаңылаңыз)");

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  // Мы отправляем ИСХОДНЫЙ текст без замен, чтобы было в точности как на оригинальном сайте ElevenLabs
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: text, 
      model_id: "eleven_multilingual_v2", // Самая стабильная модель для кыргызского/русского
      voice_settings: {
        similarity_boost: 0.75, // Идентично сайту
        stability: 0.50, // Идентично сайту
        style: 0.0,
        use_speaker_boost: true
      }
    })
  });

  if (!response.ok) {
     const errorBody = await response.json().catch(() => ({}));
     throw new Error(errorBody.detail?.message || "ElevenLabs API катасы (API ачкычыңызды текшериңиз)");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  
  currentAudio = new Audio(url);
  
  currentAudio.onplay = () => { if(onStart) onStart(); };
  currentAudio.onended = () => { if(onEnd) onEnd(); };
  
  await currentAudio.play();
  return currentAudio;
};

export const pauseSpeech = () => {
  if (currentAudio) {
      currentAudio.pause();
  }
};

export const resumeSpeech = () => {
  if (currentAudio) {
      currentAudio.play();
  }
};

export const stopSpeech = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
};
