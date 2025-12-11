interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="py-12 md:py-16 border-b border-border bg-muted/20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-page-title">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl" data-testid="text-page-subtitle">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
