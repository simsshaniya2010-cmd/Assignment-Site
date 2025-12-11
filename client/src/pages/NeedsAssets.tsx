import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Leaf, Users2, Building2, HandHeart, UserCheck } from "lucide-react";

export default function NeedsAssets() {
  return (
    <div>
      <PageHeader 
        title="Community Needs, Assets & Stakeholders"
        subtitle="An analysis of identified community health needs, existing assets, and key stakeholders involved in health improvement efforts."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Identified Community Needs" id="needs">
          <p className="text-muted-foreground leading-relaxed mb-6">
            Community needs were identified through a combination of organizational data review, 
            community surveys, focus groups, and stakeholder interviews. The following categories 
            represent priority areas for intervention.
          </p>
          
          {/* todo: remove mock functionality - replace with actual needs data */}
          <div className="grid gap-4 mt-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-red-500" />
                  <CardTitle className="text-lg">Physical Health Needs</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Limited access to primary care and preventive services
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    High rates of chronic disease management challenges
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Insufficient health education and screening programs
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Leaf className="h-5 w-5 text-green-500" />
                  <CardTitle className="text-lg">Environmental Factors</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Limited access to safe outdoor recreational spaces
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Food desert conditions in certain neighborhoods
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Transportation barriers to healthcare facilities
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Users2 className="h-5 w-5 text-blue-500" />
                  <CardTitle className="text-lg">Social Determinants</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Economic insecurity affecting health-seeking behaviors
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Language and cultural barriers to care access
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground">•</span>
                    Limited health insurance coverage in certain populations
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Community Assets" id="assets">
          <p className="text-muted-foreground leading-relaxed mb-6">
            The community possesses significant assets that can be leveraged to address 
            health needs and support program implementation.
          </p>
          
          {/* todo: remove mock functionality - replace with actual assets data */}
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Organizations & Institutions</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Local Health Department</Badge>
                  <Badge variant="secondary">Community Health Center</Badge>
                  <Badge variant="secondary">Faith-Based Organizations</Badge>
                  <Badge variant="secondary">Schools & Universities</Badge>
                  <Badge variant="secondary">Nonprofit Organizations</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <HandHeart className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Programs & Services</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Free Clinic Services</Badge>
                  <Badge variant="secondary">Food Assistance Programs</Badge>
                  <Badge variant="secondary">Youth Development Programs</Badge>
                  <Badge variant="secondary">Senior Services</Badge>
                  <Badge variant="secondary">Mental Health Support</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Gatekeepers & Stakeholders" id="stakeholders">
          <p className="text-muted-foreground leading-relaxed mb-6">
            Key stakeholders and gatekeepers have been identified who can facilitate 
            community entry and support program implementation.
          </p>
          
          {/* todo: remove mock functionality - replace with actual stakeholder data */}
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Community Leaders</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Elected officials, neighborhood association leaders, and respected 
                  community members who can advocate for and legitimize health initiatives.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Healthcare Providers</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Physicians, nurses, community health workers, and clinic administrators 
                  who provide direct care and understand local health challenges.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Partner Organizations</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Nonprofit leaders, foundation representatives, and government agency 
                  staff who can provide resources and collaborative support.
                </p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>
      </div>
    </div>
  );
}
