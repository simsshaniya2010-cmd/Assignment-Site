interface ContentSectionProps {
  title: string;
  children: React.ReactNode;
  id?: string;
}

export default function ContentSection({ title, children, id }: ContentSectionProps) {
  return (
    <section id={id} className="py-10 md:py-12">
      <div className="max-w-4xl">
        <h2 className="text-xl md:text-2xl font-semibold mb-6" data-testid={`text-section-${id || title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h2>
        <div className="prose prose-gray dark:prose-invert max-w-none leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );
}
