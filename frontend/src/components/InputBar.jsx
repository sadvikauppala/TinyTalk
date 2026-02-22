import React, { useRef, useState } from 'react';
import crab from '../assets/crab.png';

const InputBar = ({ isListening, onToggleMic, onImageUpload, onSendMessage }) => {
    const [message, setMessage] = useState('');
    const fileInputRef = useRef(null);

    const handleImageClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                onImageUpload(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim()) {
            onSendMessage(message);
            setMessage('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            handleSubmit(e);
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 flex flex-col items-center z-50 pointer-events-none">
            {/* Animated Crab */}
            <div className="w-full max-w-3xl relative h-12">
                <div className="absolute left-1/2 -bottom-2 w-14 h-auto animate-crawl -ml-7 z-10">
                    <img
                        src={crab}
                        alt="Crawling Crab"
                        className="w-full h-auto drop-shadow-md"
                    />
                </div>
            </div>

            <div className="w-full max-w-3xl bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.1)] border border-white/50 p-2 flex items-center gap-2 pointer-events-auto relative z-0">

                {/* Hidden File Input */}
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />

                {/* Upload Button */}
                <button
                    onClick={handleImageClick}
                    className="p-3 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-200 group flex-shrink-0"
                    title="Upload Image"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
                        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    </svg>
                </button>

                {/* Real Text Input */}
                <div className="flex-1 px-2">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask Zubi anything..."
                        className="w-full bg-transparent border-none focus:outline-none text-gray-700 placeholder-gray-400 py-3 text-lg"
                    />
                </div>

                {/* Action Button: Send or Mic */}
                {message.trim() ? (
                    <button
                        onClick={handleSubmit}
                        className="p-3 bg-green-500 text-white rounded-xl shadow-lg hover:bg-green-600 transition-all duration-200 flex-shrink-0"
                        title="Send Message"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m5 12 14-7-7 14-2-7-5-2Z" /><path d="m19 5-7 7" />
                        </svg>
                    </button>
                ) : (
                    <button
                        onClick={onToggleMic}
                        className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center flex-shrink-0 ${isListening
                            ? "bg-red-500 text-white shadow-lg ring-4 ring-red-100 scale-110"
                            : "text-gray-400 hover:text-green-600 hover:bg-green-50"
                            }`}
                        title={isListening ? "Stop Talking" : "Talk to Zubi"}
                    >
                        {isListening ? (
                            <div className="flex items-center gap-2 px-1">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                                </span>
                                <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Listening</span>
                            </div>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:scale-110 transition-transform">
                                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" />
                            </svg>
                        )}
                    </button>
                )}

            </div>
        </div>
    );
};

export default InputBar;
