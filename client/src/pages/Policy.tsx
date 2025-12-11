import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Scale, Home, Recycle } from "lucide-react";

export default function Policy() {
  return (
    <div>
      <PageHeader 
        title="Policy Considerations"
        subtitle="Two policy ideas that could improve community health outcomes for people with disabilities in North-Central Florida."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Policy Recommendations" id="recommendations">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Home className="h-6 w-6 text-emerald-600" />
                    <CardTitle className="text-xl">Policy #1: Local Grant Program for Home Accessibility Modifications</CardTitle>
                  </div>
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Scale className="h-3 w-3" />
                    Moderate Feasibility
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Summary</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    County or municipal grants to fund ramps, grab bars, and threshold modifications for 
                    low-income residents with disabilities, administered via local CILs or community action agencies.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">How It Helps</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Lowers financial barriers to home access, reduces falls and emergency utilization, 
                    and expands capacity for local ramp programs.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      Pros
                    </h4>
                    <ul className="space-y-2">
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Direct impact on recipients
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Measurable outcomes (ramps built, falls prevented)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-600" />
                      Cons
                    </h4>
                    <ul className="space-y-2">
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                        Requires budget allocation
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                        Permitting complexity
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-2">Feasibility Assessment</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <strong>Moderate.</strong> Municipalities may support fall-prevention initiatives, 
                    but competing budget priorities can be a barrier.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Recycle className="h-6 w-6 text-emerald-600" />
                    <CardTitle className="text-xl">Policy #2: State Incentives for Nonprofit DME Reuse Networks</CardTitle>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Scale className="h-3 w-3" />
                    Variable Feasibility
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Summary</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    State grants or tax incentives to support nonprofit equipment donation, refurbishment, 
                    and distribution networks to increase access to safe durable medical equipment (DME).
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">How It Helps</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Expands equipment availability, reduces waste, and lowers costs for consumers 
                    and CILs operating equipment closets.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      Pros
                    </h4>
                    <ul className="space-y-2">
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Environmental benefits (reduced waste)
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Public health benefits (increased access)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-600" />
                      Cons
                    </h4>
                    <ul className="space-y-2">
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                        Requires oversight for device safety
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                        Startup funding needed
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-2">Feasibility Assessment</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <strong>Variable.</strong> Partnerships with health systems and advocacy groups 
                    increase chances of legislative support.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </ContentSection>
      </div>
    </div>
  );
}
