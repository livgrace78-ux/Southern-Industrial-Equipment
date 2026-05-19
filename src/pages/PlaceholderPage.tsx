export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <h1 className="text-3xl font-display font-bold text-industrial-navy mb-4">{title}</h1>
        <p className="text-slate-500">This section is currently under development.</p>
      </div>
    </div>
  );
}
