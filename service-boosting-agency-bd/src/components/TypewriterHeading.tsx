import React, { useState, useEffect, useRef } from 'react';

interface TypewriterHeadingProps {
  text: string;
  className?: string;
  speed?: number;
  cursorColor?: string;
}

export const TypewriterHeading: React.FC<TypewriterHeadingProps> = ({
  text,
  className = '',
  speed = 45,
  cursorColor = 'bg-cyan-400',
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const containerRef = useRef<HTMLHeadingElement>(null);

  // Trigger typewriter when entering viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  // Handle character by character typewriter
  useEffect(() => {
    if (!hasStarted) return;

    // Reset if text changes (e.g. language toggle)
    setDisplayedText('');
    setIsCompleted(false);

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
        // Completed - keep cursor blinking for 2 seconds then fade out
        setTimeout(() => {
          setIsCompleted(true);
        }, 2200);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [hasStarted, text, speed]);

  return (
    <h2 ref={containerRef} className={`${className} inline-flex items-baseline flex-wrap`}>
      <span>{hasStarted ? displayedText : text}</span>
      {/* Blinking Typewriter Cursor: Active while typing and fades out gracefully after finish */}
      <span
        className={`inline-block w-[3px] h-[0.8em] ml-1.5 align-baseline transition-opacity duration-700 ${cursorColor} ${
          !hasStarted || isCompleted ? 'opacity-0' : 'animate-cursor-blink opacity-100'
        }`}
      />
    </h2>
  );
};
