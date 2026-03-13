import Card from "@/components/ui/Card";

export default function StatCard({ title, value, trend }: { title: string; value: string; trend?: string }) {
  return (
    <Card className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-wide text-slate-500">{title}</p>
      <p className="text-2xl font-semibold">{value}</p>
      {trend ? <p className="text-xs text-moss">{trend}</p> : null}
    </Card>
  );
}
