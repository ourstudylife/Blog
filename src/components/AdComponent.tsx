import React from 'react';

interface AdComponentProps {
    slotId?: string; // For Google AdSense slot ID
    format?: 'auto' | 'fluid' | 'rectangle';
    className?: string;
    label?: string; // "Advertisement" label
}

const AdComponent: React.FC<AdComponentProps> = ({
    slotId = '1234567890', // Default placeholder
    format = 'auto',
    className = '',
    label = 'Advertisement'
}) => {
    return (
        <div className={`w-full my-6 flex flex-col items-center justify-center ${className}`}>
            {label && (
                <span className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">
                    {label}
                </span>
            )}

            {/* Ad Container */}
            <div className="w-full bg-gray-100 border border-gray-200 rounded-lg overflow-hidden min-h-[100px] flex items-center justify-center relative">

                {/* 
                    THIS IS WHERE THE AD CODE GOES 
                    For Google AdSense, you would uncomment the code below and remove the placeholder text.
                */}

                {/* 
                <ins className="adsbygoogle"
                     style={{ display: 'block' }}
                     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
                     data-ad-slot={slotId}
                     data-ad-format={format}
                     data-full-width-responsive="true"></ins>
                <script>
                     (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
                */}

                {/* Placeholder for Development */}
                <div className="text-center p-4">
                    <p className="text-gray-400 font-medium text-sm">Ad Space</p>
                    <p className="text-gray-300 text-xs mt-1">Slot ID: {slotId}</p>
                </div>
            </div>
        </div>
    );
};

export default AdComponent;
