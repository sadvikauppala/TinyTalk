import React, { useState, useEffect, useCallback, useRef } from 'react';
import ImageSection from './components/ImageSection';
import AvatarSection from './components/AvatarSection';
import InputBar from './components/InputBar';
import StatusIndicator from './components/StatusIndicator';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { createChatSession, sendMessageToGemini } from './utils/geminiApi';
import ocean_bg from './assets/ocean_bg.png';
import fish from './assets/fish.png';


function App() {
  const [highlight, setHighlight] = useState(null);
  const [image, setImage] = useState(ocean_bg);
  const [speechText, setSpeechText] = useState("Hi there! I'm Zubi. Welcome to our underwater adventure! 🌊 Are you ready to explore the deep blue sea?");
  const { speak, isSpeaking } = useSpeechSynthesis();
  const { transcript, isListening, startListening, stopListening } = useSpeechRecognition();

  // Gemini Chat Session Reference
  const chatSessionRef = useRef(null);
  const [hasApiKey, setHasApiKey] = useState(true);

  // Initialize Chat Session on mount
  useEffect(() => {
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      setHasApiKey(false);
      setSpeechText("Oh no! I need my special explorer badge (API Key) to talk! Please add it to the .env.local file.");
      return;
    }
    chatSessionRef.current = createChatSession();
  }, []);

  const handleAIResponse = useCallback(async (userTranscript) => {
    if (!chatSessionRef.current || !hasApiKey) return;
    if (!userTranscript.trim()) return;

    // Show a loading/thinking state if needed (optional, keeping it simple here)
    // setSpeechText("Hmm..."); 

    // Call Gemini API
    const response = await sendMessageToGemini(chatSessionRef.current, userTranscript);

    if (response.functionCall) {
      setHighlight(response.functionCall);
    } else {
      setHighlight(null);
    }

    setSpeechText(response.text);
    speak(response.text);
  }, [speak]);

  // Initial Greeting
  useEffect(() => {
    const timer = setTimeout(() => {
      speak(speechText);
    }, 1000);
    return () => clearTimeout(timer);
  }, []); // Run once on mount

  // Watch transcript and respond when user stops talking (and transcript has content)
  useEffect(() => {
    if (transcript && !isListening) {
      handleAIResponse(transcript);
    }
  }, [transcript, isListening, handleAIResponse]);

  const toggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      setHighlight(null);
      startListening();
    }
  };

  const handleImageUpload = (newImage) => {
    setImage(newImage);
    setHighlight(null);
    speak("Wow! What a beautiful new view of the ocean! Let's see what's hidden here.");
  };

  const handleTypedMessage = (msg) => {
    handleAIResponse(msg);
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-8 pb-32 font-sans selection:bg-blue-200 overflow-x-hidden">
      {/* Full-screen Background */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-70 blur-[2px]"
        style={{ backgroundImage: `url(${ocean_bg})` }}
      />

      {/* Blue Tint Overlay */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-blue-50/20 to-teal-100/40 pointer-events-none" />

      {/* Decorative Bubbles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-80 z-0">
        <div className="absolute top-10 left-10 text-4xl animate-bounce">🫧</div>
        <div className="absolute bottom-20 right-20 text-6xl animate-pulse">🫧</div>
        <div className="absolute top-1/3 right-10 text-5xl animate-bounce delay-700">🫧</div>
        <div className="absolute bottom-1/3 left-10 text-3xl animate-pulse delay-300">🫧</div>
      </div>


      {/* Animated Fish */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/3 left-0 w-32 h-auto animate-fish-swim">
          <img
            src={fish}
            alt="Swimming Fish"
            className="w-full h-auto drop-shadow-xl opacity-90"
          />
        </div>
      </div>

      <header className="relative z-10 text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 tracking-tight drop-shadow-sm">
          Tiny <span className="text-teal-600">Talk</span>
        </h1>
        <p className="mt-2 text-blue-700 font-medium text-lg italic">Explore the deep with Zubi! 🫧🐢</p>
      </header>

      <main className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        <ImageSection highlight={highlight} src={image} />

        <StatusIndicator isSpeaking={isSpeaking} isListening={isListening} />

        <AvatarSection isSpeaking={isSpeaking} speech={speechText} />

        <InputBar
          isListening={isListening}
          onToggleMic={toggleMic}
          onImageUpload={handleImageUpload}
          onSendMessage={handleTypedMessage}
        />

        {transcript && isListening && (
          <div className="mt-4 p-3 bg-white/60 rounded-xl border border-dashed border-gray-300 max-w-md">
            <p className="text-sm text-gray-500 italic">" {transcript} "</p>
          </div>
        )}
      </main>

      <footer className="relative z-10 mt-12 text-blue-900/40 text-sm font-medium">
      </footer>
    </div>
  );
}

export default App;