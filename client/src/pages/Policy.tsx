import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Scale, Navigation, Megaphone } from "lucide-react";

export default function Policy() {
  return (
    <div>
      <PageHeader 
        title="5. Policy Proposals (Florida)"
        subtitle="Two policy ideas chosen to directly address barriers: transportation and access to steady outreach and programming."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Policy Recommendations" id="recommendations">
          <div className="space-y-8">
            <Card className="border-l-4 border-l-emerald-500">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Navigation className="h-6 w-6 text-emerald-600" />
                    <CardTitle className="text-xl">Florida Community Navigation & Independence Support Act (CNISA)</CardTitle>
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
                    State-funded Independence Navigators based at CILs, an interagency referral response system, 
                    micro-grants for immediate independence barriers ($250–$1,000), and targeted incentives for 
                    employers and landlords partnering with CILs.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">How It Helps</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Speeds navigation of services, reduces small financial barriers that block employment or 
                    participation, and strengthens the CIL role as a liaison for anyone seeking independence.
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
                        Immediate problem-solving capacity
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Increases retention in employment and services
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Helps rural residents with application/transportation costs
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
                        Requires state funding and administrative oversight
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                        Vulnerable to budget cuts
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-2">Feasibility Assessment</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <strong>Moderate</strong> — strong local buy-in likely; state budget realities are the main obstacle.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-emerald-500">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Megaphone className="h-6 w-6 text-emerald-600" />
                    <CardTitle className="text-xl">Florida Social Outreach & Access Expansion Policy (SOAEP)</CardTitle>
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
                    State-funded outreach grants for CILs, required distribution points in public agencies, 
                    an annual Community Independence Expo, and small social-media outreach grants to promote services.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">How It Helps</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Regularizes outreach so residents actually learn about services; builds trust through 
                    repeated presence (events, social media, public distribution points).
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
                        Improves awareness of available services
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Increases program participation
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2 before:text-emerald-600">
                        Strengthens partner engagement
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
                        Requires sustained funding
                      </li>
                      <li className="text-sm text-muted-foreground pl-6 relative before:content-['•'] before:absolute before:left-2">
                        Coordination across state/local sites needed
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-2">Feasibility Assessment</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <strong>Moderate</strong> — more likely if paired with workforce and health initiatives.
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
