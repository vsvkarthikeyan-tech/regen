
import React, { useEffect, useState } from 'react';
import { COLORS } from '../constants';

interface ScoreDialProps {
  score: number;
  size?: number;
}

export const ScoreDial: React.FC<ScoreDialProps> = ({ score, size = 180 }) => {
  const [offset, setOffset] = useState(0);
  const radius = (size / 2) - 15;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const progressOffset = ((100 - score) / 100) * circumference;
    setOffset(progressOffset);
  }, [score, circumference]);

  const getStrokeColor = () => {
    if (score >= 80) return '#1B5E20';
    if (score >= 60) return '#FBC02D';
    return '#C62828';
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 filter drop-shadow-sm">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          className="text-slate-100 dark:text-slate-800"
          strokeWidth="12"
          fill="transparent"
        />
        {/* Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getStrokeColor()}
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-in-out"
        />
        {/* Inner Border */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 12}
          stroke="currentColor"
          className="text-slate-50 dark:text-slate-800"
          strokeWidth="1"
          fill="transparent"
          strokeDasharray="4 4"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-5xl font-black text-slate-900 dark:text-white serif leading-none">{score}</span>
        <div className="h-[1px] w-8 bg-slate-200 dark:bg-slate-700 my-2"></div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-black">Score</span>
      </div>
    </div>
  );
};
