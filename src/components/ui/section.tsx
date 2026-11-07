import { cn } from "@/components/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
  children: React.ReactNode
}

export function Section({ id, children, className, ...props }: SectionProps) {
  return (
    <section id={id} className={cn("section-py", className)} {...props}>
      {children}
    </section>
  )
}
