import { useEffect } from 'react';

// Glowing greenish-blue cursor. Fine-pointer devices only; touch keeps the native cursor.
export function Cursor() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0, frame = 0;

    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
    };
    const animate = () => {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
      frame = requestAnimationFrame(animate);
    };
    const over = (e) => document.body.classList.toggle(
      'cursor-active', !!(e.target.closest && e.target.closest('a, button, .panel'))
    );

    document.body.classList.add('has-cursor');
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    animate();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.body.classList.remove('has-cursor', 'cursor-active');
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
    </>
  );
}
