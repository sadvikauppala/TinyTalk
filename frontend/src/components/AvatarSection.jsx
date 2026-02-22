import React from 'react';

const AvatarSection = ({ isSpeaking, speech }) => {
    return (
        <div className="mt-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 w-full max-w-2xl flex gap-4 items-start border-2 border-green-100">
            {/* Avatar Container */}
            <div className="relative">
                <div className={`w-20 h-20 flex items-center justify-center text-5xl rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 shadow-lg transition-transform duration-300 ${isSpeaking ? "animate-bounce scale-110" : "scale-100"}`}>
                    🤖
                </div>
                {isSpeaking && (
                    <div className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-500"></span>
                    </div>
                )}
            </div>

            {/* Speech Bubble */}
            <div className="bg-green-50 p-5 rounded-2xl flex-1 shadow-inner relative border border-green-200">
                <div className="absolute top-4 -left-2 w-4 h-4 bg-green-50 border-l border-b border-green-200 rotate-45"></div>
                <p className="text-xl font-medium text-gray-800 leading-relaxed italic">
                    "{speech}"
                </p>
            </div>
        </div>
    );
};

export default AvatarSection;
