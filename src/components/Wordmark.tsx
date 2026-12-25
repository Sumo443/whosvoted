export default function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <span className={`font-serif tracking-[0.12em] ${small ? "text-sm" : "text-[17px]"} text-ink`}>
      WHO<span className="mx-[0.35em] inline-block h-[0.62em] w-[0.62em] translate-y-[-0.04em] border border-ink bg-nay align-middle" aria-hidden />VOTED
    </span>
  );
}
