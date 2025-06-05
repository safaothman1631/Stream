'use client';
import type React from 'react';
import { useState, useEffect } from 'react';
import LoadingScreen from '@/components/common/LoadingScreen';

interface AppProvidersProps {
  children: React.ReactNode;
}

const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading or specific checks
    // For now, just use the LoadingScreen's internal timer
  }, []);

  const handleLoaded = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen onLoaded={handleLoaded} />;
  }

  return <>{children}</>;
};

export default AppProviders;
