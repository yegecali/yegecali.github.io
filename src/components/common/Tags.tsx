import { Badge } from '@/components/ui/badge'

export default function Tags({ items }: { items: readonly string[] }) {
  return (
    <div className="tags">
      {items.map(item => (
        <Badge key={item} variant="secondary">{item}</Badge>
      ))}
    </div>
  )
}
