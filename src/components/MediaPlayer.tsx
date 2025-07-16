import React from 'react';

type MediaPlayerProps = {
  src: string;
  type: 'audio' | 'video';
  title?: string;
};

export default function MediaPlayer({ src, type, title }: MediaPlayerProps) {
  return (
    <div className="w-full flex flex-col items-center">
      {title && <h2 className="text-xl font-bold mb-4">{title}</h2>}
      {type === 'audio' ? (
        <audio controls className="w-full max-w-xl">
          <source src={src} />
          Your browser does not support the audio element.
        </audio>
      ) : (
        <video controls className="w-full max-w-3xl rounded-lg shadow-lg" poster="">
          <source src={src} />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
} 