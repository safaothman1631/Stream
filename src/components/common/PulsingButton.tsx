import type React from 'react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PulsingButtonProps extends ButtonProps {
  children: React.ReactNode;
}

const PulsingButton: React.FC<PulsingButtonProps> = ({ children, className, ...props }) => {
  return (
    <Button
      className={cn(
        "animate-pulse-red font-headline text-lg tracking-wider py-3 px-8",
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
};

export default PulsingButton;
