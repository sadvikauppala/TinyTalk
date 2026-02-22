import React from 'react';

const StatusIndicator = ({ isSpeaking, isListening }) => {
    if (!isSpeaking && !isListening) return <div className="h-8" />;

    return (
        <div className="mt-6 px-6 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/50 shadow-sm flex items-center gap-3 animate-fade-in">
            {isSpeaking && (
                <span className="flex items-center gap-2 text-purple-700 font-semibold">
                    <span className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce delay-75"></span>
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce delay-150"></span>
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce delay-300"></span>
                    </span>
                    AI is speaking...
                </span>
            )}
            {isListening && (
                <span className="flex items-center gap-2 text-red-600 font-semibold">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    Listening to you...
                </span>
            )}
        </div>
    );
};

export default StatusIndicator;
