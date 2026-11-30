'use client';
// Renders its children only once Disciple has launched (checked in the browser, so static pages unhide on time).
import { useEffect, useState } from 'react'; import { discipleLive, DISCIPLE_LAUNCH } from '../lib/launch';
export default function AfterLaunch({ children }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (discipleLive(Date.now(), process.env.NEXT_PUBLIC_VERCEL_ENV)) { setOn(true); return; }
    const ms = DISCIPLE_LAUNCH - Date.now();
    if (ms < 2 ** 31) { const id = setTimeout(() => setOn(true), ms); return () => clearTimeout(id); }
  }, []);
  return on ? children : null;
}
