/** Official-style store marks: colourful Play triangle, white AppGallery flower. */
export function PlayMark({ className = "store-mark" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#34A853" d="M12.9 12.2 4.2 21.8c.28.4.75.7 1.28.7.4 0 .77-.12 1.08-.34l9.16-5.25-2.82-4.7z" />
      <path fill="#FBBC04" d="m21.1 10.35-3.02-1.73-3.17 3.58 2.9 2.9 3.29-1.88c.87-.5.87-1.76 0-2.26z" />
      <path fill="#EA4335" d="M4.2 2.2c-.17.27-.28.6-.28 1.02v17.56c0 .4.1.72.28 1.02L12.9 12.2 4.2 2.2z" />
      <path fill="#4285F4" d="m15.54 14.81-2.64-2.61L4.2 2.2l11.34 6.5c.87.5.87 1.76 0 2.26v3.85z" />
    </svg>
  );
}

export function AppGalleryMark({ className = "store-mark" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g fill="currentColor">
        <ellipse cx="12" cy="6.15" rx="3.05" ry="4.35" />
        <ellipse cx="12" cy="6.15" rx="3.05" ry="4.35" transform="rotate(72 12 12)" />
        <ellipse cx="12" cy="6.15" rx="3.05" ry="4.35" transform="rotate(144 12 12)" />
        <ellipse cx="12" cy="6.15" rx="3.05" ry="4.35" transform="rotate(216 12 12)" />
        <ellipse cx="12" cy="6.15" rx="3.05" ry="4.35" transform="rotate(288 12 12)" />
      </g>
    </svg>
  );
}

export function StoreMark({ kind, className = "store-mark" }: { kind: string; className?: string }) {
  const play = kind === "play" || kind === "play_url";
  if (play) return <PlayMark className={className} />;
  if (kind === "huawei" || kind === "huawei_url") return <AppGalleryMark className={className} />;
  return null;
}

export function isStoreKind(kind: string) {
  return kind === "play" || kind === "play_url" || kind === "huawei" || kind === "huawei_url";
}
