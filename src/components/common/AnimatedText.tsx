'use client';
import type React from 'react';
import { useState, useEffect } from 'react';

interface AnimatedTextProps {
  text: string;
  speed?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  speed = 100,
  className = '',
  as: Component = 'p',
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const period = 2000; // Time to pause at the end of typing

  useEffect(() => {
    let ticker: NodeJS.Timeout;
    const handleType = () => {
      const fullText = text; // In this version, we don't loop through multiple texts
      const currentText = isDeleting ? fullText.substring(0, displayedText.length - 1) : fullText.substring(0, displayedText.length + 1);
      setDisplayedText(currentText);

      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), period);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setLoopNum(prevLoopNum => prevLoopNum + 1); // Optional: if you want to re-trigger typing effect for the same text
      }
    };

    // Only type once for this component's text
    if (loopNum === 0 || (isDeleting && displayedText === '')) {
       ticker = setTimeout(handleType, isDeleting ? speed / 2 : speed);
    } else if (displayedText === text && !isDeleting) {
      // Text fully displayed, do nothing further unless reset
    }


    return () => clearTimeout(ticker);
  }, [displayedText, isDeleting, text, speed, loopNum, period]);
  
  // Reset effect if text prop changes
  useEffect(() => {
    setDisplayedText('');
    setIsDeleting(false);
    setLoopNum(0);
  },[text])


  return (
    <Component className={`${className} type-caret`}>
      {displayedText}
    </Component>
  );
};

export default AnimatedText;
