import { Layout } from "@/components/layout";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="font-serif text-3xl italic opacity-70">404</div>
        <div className="font-mono text-xs uppercase tracking-widest opacity-50 text-center max-w-sm">
          The requested wing of the museum does not exist.
        </div>
        <Link href="/" className="mt-8 font-mono text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-colors">
          Return to Gallery
        </Link>
      </div>
    </Layout>
  );
}
