import { useEffect, useState } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function RoleTypewriter({ roles }) {
  const prefersReduced = useReducedMotionSafe();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(roles[0]?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced || roles.length <= 1) return;

    const currentRole = roles[roleIndex];
    let timeoutId;

    if (!isDeleting && charIndex < currentRole.length) {
      timeoutId = setTimeout(() => setCharIndex((prev) => prev + 1), 65);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && charIndex > 0) {
      timeoutId = setTimeout(() => setCharIndex((prev) => prev - 1), 35);
    } else {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 220);
    }

    return () => clearTimeout(timeoutId);
  }, [charIndex, isDeleting, roleIndex, roles, prefersReduced]);

  const currentText = prefersReduced
    ? roles[0]
    : roles[roleIndex].slice(0, charIndex);

  return (
    <span className="inline-flex items-center font-display font-bold text-primary">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true">{currentText}</span>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.05em] w-[2.5px] animate-pulse rounded-full bg-primary align-middle"
        />
      )}
    </span>
  );
}
