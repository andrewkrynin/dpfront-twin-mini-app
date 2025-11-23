'use client';

import { useEffect, useState } from 'react';

interface DeviceState {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLargeDesktop: boolean;
  isPortrait: boolean;
  isLandscape: boolean;
  width: number;
  height: number;
}

// Breakpoints for device detection
const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1440,
} as const;

export const useDevice = (): DeviceState => {
  const [deviceState, setDeviceState] = useState<DeviceState>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isLargeDesktop: false,
    isPortrait: false,
    isLandscape: false,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const updateDeviceState = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      const isMobile = width < BREAKPOINTS.mobile;
      const isTablet = width >= BREAKPOINTS.mobile && width < BREAKPOINTS.tablet;
      const isDesktop = width >= BREAKPOINTS.tablet && width < BREAKPOINTS.desktop;
      const isLargeDesktop = width >= BREAKPOINTS.desktop;
      const isPortrait = height > width;
      const isLandscape = width > height;

      setDeviceState({
        isMobile,
        isTablet,
        isDesktop,
        isLargeDesktop,
        isPortrait,
        isLandscape,
        width,
        height,
      });
    };

    // Set initial state
    updateDeviceState();

    // Add event listener for window resize
    window.addEventListener('resize', updateDeviceState);

    // Cleanup event listener
    return () => {
      window.removeEventListener('resize', updateDeviceState);
    };
  }, []);

  return deviceState;
};
