import { useEffect, useState } from 'react';

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useShouldUse3D(reduceMotion) {
  const [canUse3D, setCanUse3D] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setCanUse3D(false);
      return;
    }
    const isSmall = window.innerWidth < 768;
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
    if (isSmall || lowCores || !isWebGLAvailable()) {
      setCanUse3D(false);
      return;
    }
    setCanUse3D(true);
  }, [reduceMotion]);

  return canUse3D;
}

export function useVisibilityPause(ref) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setActive(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);

    let observer;
    if (ref.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setActive(entry.isIntersecting && !document.hidden);
        },
        { threshold: 0.05 }
      );
      observer.observe(ref.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (observer) observer.disconnect();
    };
  }, [ref]);

  return active;
}
