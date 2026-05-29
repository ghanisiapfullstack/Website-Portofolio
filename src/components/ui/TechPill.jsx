export default function TechPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-hairline bg-white px-3 py-1 text-xs font-medium text-ink/80 transition-colors duration-200 hover:border-accent hover:text-accent">
      {children}
    </span>
  );
}
