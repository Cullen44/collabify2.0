import { Nav } from "./Nav";
import { Footer } from "./Footer";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className={`flex-1 ${className ?? ""}`}>{children}</main>
      <Footer />
    </div>
  );
}
