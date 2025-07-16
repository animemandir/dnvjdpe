import React from 'react';

type DownloadButtonProps = {
  url: string;
  label?: string;
  fileName?: string;
};

export default function DownloadButton({ url, label = 'Download', fileName }: DownloadButtonProps) {
  return (
    <a
      href={url}
      download={fileName}
      className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition text-center"
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  );
} 