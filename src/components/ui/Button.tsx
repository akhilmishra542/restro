import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { label?: string };

export default function Button({ label, ...rest }: Props) {
  return (
    <button {...rest} className={`px-3 py-1 rounded-md bg-slate-800 text-white ${rest.className || ''}`}>
      {label ?? rest.children}
    </button>
  );
}
