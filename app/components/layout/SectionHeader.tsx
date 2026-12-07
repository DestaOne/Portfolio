/** Title row with the thick line under it. `badge` is the small box on the right. */
export default function SectionHeader({ title, badge }: { title: React.ReactNode; badge?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b-4 border-black pb-3 sm:mb-16 sm:pb-4">
      {title}
      {badge && <span className="brut-sm bg-white px-3 py-1 font-mono text-sm font-bold">{badge}</span>}
    </div>
  );
}
