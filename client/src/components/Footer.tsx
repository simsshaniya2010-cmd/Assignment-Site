export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center text-sm text-muted-foreground">
          <p data-testid="text-footer">
            Community Health Semester Project
          </p>
          <p className="mt-1">
            Developed for academic purposes only
          </p>
        </div>
      </div>
    </footer>
  );
}
