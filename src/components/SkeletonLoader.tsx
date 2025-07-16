import React from 'react';

type SkeletonLoaderProps = {
  count?: number;
  type?: 'card' | 'list';
  height?: string;
  width?: string;
};

export default function SkeletonLoader({ count = 6, type = 'card', height = '150px', width = '100%' }: SkeletonLoaderProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${type === 'card' ? 'shadow p-6 m-2' : 'my-2'}`}
          style={{ height, width }}
        />
      ))}
    </>
  );
} 