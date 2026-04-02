import { Link } from "react-router-dom";

export function AppHeader() {
  return (
    <header className="border-b bg-background sticky top-0 z-10">
      <div className="mx-auto flex h-14 max-w-5xl items-center px-6">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="text-primary">Cascade</span>
          <span className="text-muted-foreground font-normal">AI</span>
        </Link>
        <nav className="ml-8 flex items-center gap-4 text-sm">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
