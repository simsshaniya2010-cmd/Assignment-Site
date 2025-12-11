import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Wrench, Users2, Building2, UserCheck } from "lucide-react";

export default function NeedsAssets() {
  return (
    <div>
      <PageHeader 
        title="Community Needs, Assets & Stakeholders"
        subtitle="An analysis of identified community health needs, existing assets, and key stakeholders involved in supporting independent living for people with disabilities."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Identified Needs" id="needs">
          <p className="text-muted-foreground leading-relaxed mb-6">
            Major needs identified through CILNCF program offerings and community-driven priorities:
          </p>
          
          <div className="grid gap-4 mt-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Wrench className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-lg">Home Access & Mobility</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Safe home access and mobility supports (ramps, home modifications)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Durable medical equipment (DME) access and loan/referral systems
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Users2 className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-lg">Skills & Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Independent living skills, benefits navigation, and peer support
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Accessible communication (ASL, plain language) and transportation options
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="How Needs Were Determined" id="determination">
          <p className="text-muted-foreground leading-relaxed">
            These needs are documented by the types of services CILNCF operates (e.g., ramp program, equipment closet, 
            ILS classes) and by using consumer-driven input channels (peer support and governance). Using organizational 
            program offerings as indicators is a pragmatic method for aligning the project to demonstrated community 
            priorities (CILNCF, n.d.).
          </p>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Community Assets & Stakeholders" id="assets">
          <p className="text-muted-foreground leading-relaxed mb-6">
            The community possesses significant assets that can be leveraged to address 
            health needs and support program implementation.
          </p>
          
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-emerald-600" />
                <CardTitle className="text-lg">Key Assets</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  CILNCF staff, peer leaders, and volunteer ramp builders
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  High School High Tech (HSHT) relationships and youth volunteers
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Local nonprofits, faith groups, and county human services
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Sign language and accessibility resources coordinated through CILNCF
                </li>
              </ul>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Gatekeepers & Entry Points" id="gatekeepers">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Primary Gatekeepers</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  CILNCF program coordinators and executive staff serve as the primary gatekeepers 
                  for community entry and program coordination.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Community Voices</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Peer leaders and long-term consumers are influential community voices who 
                  provide guidance and credibility for new initiatives.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Youth Outreach</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  School and vocational program contacts facilitate outreach to youth 
                  transitioning to independent living.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <p className="text-sm text-muted-foreground mt-6">
            These stakeholders will be engaged during planning and implementation phases.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}
