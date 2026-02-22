import React from 'react';


const ImageSection = ({ highlight, src }) => {
   const hotspots = {
  fish: { top: "60%", left: "75%", width: "120px", height: "120px" },
  coral: { top: "70%", left: "25%", width: "150px", height: "150px" },
  seaweed: { top: "55%", left: "50%", width: "120px", height: "150px" },
  rocks: { top: "65%", left: "60%", width: "180px", height: "120px" },
};
    const activeHighlight = hotspots[highlight];

    return (
        <div className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <img
                src={src || 'https://img.freepik.com/free-vector/cartoon-jungle-background-landscape_23-2148967912.jpg'}
                alt="Adventure Scene"
                className="w-full object-cover aspect-[16/9]"
                onError={(e) => {
                    e.target.src = 'https://img.freepik.com/free-vector/cartoon-jungle-background-landscape_23-2148967912.jpg';
                }}
            />
            {activeHighlight && (
                <div
                    className="absolute border-4 border-yellow-400 rounded-full animate-pulse shadow-[0_0_20px_rgba(250,204,21,0.8)]"
                    style={{
                        top: activeHighlight.top,
                        left: activeHighlight.left,
                        width: activeHighlight.width,
                        height: activeHighlight.height,
                        transform: 'translate(-50%, -50%)',
                    }}
                />
            )}
        </div>
    );
};

export default ImageSection;
