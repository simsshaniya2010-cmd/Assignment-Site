import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Scale } from "lucide-react";

interface PolicyCardProps {
  title: string;
  description: string;
  pros: string[];
  cons: string[];
  feasibility: "high" | "medium" | "low";
}

export default function PolicyCard({ title, description, pros, cons, feasibility }: PolicyCardProps) {
  const feasibilityConfig = {
    high: { label: "High Feasibility", variant: "default" as const },
    medium: { label: "Medium Feasibility", variant: "secondary" as const },
    low: { label: "Low Feasibility", variant: "outline" as const },
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <CardTitle className="text-xl">{title}</CardTitle>
          <Badge variant={feasibilityConfig[feasibility].variant} className="flex items-center gap-1">
            <Scale className="h-3 w-3" />
            {feasibilityConfig[feasibility].label}
          </Badge>
        </div>
        <p className="text-muted-foreground mt-2 leading-relaxed">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
              Benefits
            </h4>
            <ul className="space-y-2">
              {pros.map((pro, index) => (
                <li key={index} className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              Drawbacks
            </h4>
            <ul className="space-y-2">
              {cons.map((con, index) => (
                <li key={index} className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
