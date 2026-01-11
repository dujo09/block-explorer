export default function HashInline({ text, max = 20 }) {
  if (!text) return null;
  if (text.length <= max) return <code className="font-mono">{text}</code>;
  return (
    <span className="font-mono">
      {text.slice(0, Math.floor(max / 2))}…
      {text.slice(text.length - Math.floor(max / 2))}
    </span>
  );
}
