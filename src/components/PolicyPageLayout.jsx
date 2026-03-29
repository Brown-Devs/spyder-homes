export default function PolicyPageLayout({ title, lastUpdated, children }) {
  return (
    <div className="pt-20 min-h-screen bg-brand-light">
      <section className="bg-brand-blue py-16 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">{title}</h1>
        {lastUpdated && (
          <p className="text-brand-gold text-sm tracking-widest uppercase">Last Updated: {lastUpdated}</p>
        )}
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100 rounded-sm">
          <div className="prose prose-blue max-w-none text-gray-700 space-y-6 text-lg leading-relaxed">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
