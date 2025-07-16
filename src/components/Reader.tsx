import React from 'react';

type ReaderProps = {
  title: string;
  content: string;
  images?: string[];
  type: 'text' | 'comic';
};

export default function Reader({ title, content, images, type }: ReaderProps) {
  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-lg shadow p-8 mt-8">
      <h1 className="text-3xl font-bold mb-6 text-center">{title}</h1>
      {type === 'text' ? (
        <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed whitespace-pre-line">{content}</div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          {images?.map((src, i) => (
            <img key={i} src={src} alt={`Comic page ${i + 1}`} className="rounded shadow max-w-full" />
          ))}
          {content && <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed whitespace-pre-line mt-6">{content}</div>}
        </div>
      )}
    </div>
  );
} 