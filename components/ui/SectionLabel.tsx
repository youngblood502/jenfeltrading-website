import { cn } from "@/lib/cn";

export function SectionLabel({ index, children, className }: { index: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("eyebrow flex items-center gap-3", className)}>
      <span className="text-gold">{index}</span>
      <span className="h-px w-10 bg-husk" />
      <span>{children}</span>
    </div>
  );
}
