import { useRef } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

export default function DetailDialog({ label, title, description, image, items = [], to, action }) {
  const ref = useRef(null);
  return (
    <>
      <Button fullWidth onClick={() => ref.current.showModal()}>{label}</Button>
      <dialog ref={ref} aria-label={title} onClick={(e) => e.target === ref.current && ref.current.close()}
        className="m-auto w-[min(34rem,92vw)] overflow-hidden rounded-3xl p-0 shadow-2xl backdrop:bg-[#12658F]/60 backdrop:backdrop-blur-sm">
        <img src={image} alt="" className="aspect-video w-full object-cover" loading="lazy" />
        <button type="button" aria-label="Close" onClick={() => ref.current.close()} className="absolute top-3 right-3 rounded-full bg-white p-2">
          <X className="h-4 w-4" />
        </button>
        <div className="space-y-4 p-6 text-[#3F4143]">
          <h2 className="text-xl">{title}</h2>
          <p>{description}</p>
          <ul className="list-disc pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          <Button to={to} variant="secondary" fullWidth>{action}</Button>
        </div>
      </dialog>
    </>
  );
}
