"use client";

export default function ShareButton({ text, url, label }: { text: string; url: string; label?: string }) {
  const open = () => {
    const u = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(u, "_blank", "noopener,noreferrer,width=600,height=420");
  };
  return (
    <button onClick={open} className="text-[13px] text-ink-soft underline decoration-rule hover:decoration-ink hover:text-ink">
      {label || "Xで共有する"}
    </button>
  );
}
