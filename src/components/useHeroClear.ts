'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Keeps the floating controls out of the way of content: on the home page they wait until the first screen
 * has been scrolled, and everywhere they fade while the page is scrolling and return once it is still.
 * A control that is open or focused is never hidden.
 */
export function useHeroClear() {
  const path = usePathname();
  const [past, setPast] = useState(false);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const on = () => {
      setPast(window.scrollY > 180);
      setMoving(true);
      clearTimeout(t);
      t = setTimeout(() => setMoving(false), 700);
    };
    const r = requestAnimationFrame(() => setPast(window.scrollY > 180));
    window.addEventListener('scroll', on, { passive: true });
    return () => { cancelAnimationFrame(r); clearTimeout(t); window.removeEventListener('scroll', on); };
  }, []);
  return (path === '/en' && !past) || moving;
}
