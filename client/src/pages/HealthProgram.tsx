import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Lightbulb, Users, Calendar, CheckCircle2 } from "lucide-react";

export default function HealthProgram() {
  return (
    <div>
      <PageHeader 
        title="Health Issue, Program Plan & Community Engagement"
        subtitle="Details on the selected health issue, proposed community health program, and strategies for community entry and engagement."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Selected Health Issue" id="health-issue">
          {/* todo: remove mock functionality - replace with actual health issue data */}
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-primary" />
                <CardTitle className="text-xl">Chronic Disease Prevention and Management</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                The selected health issue focuses on chronic disease prevention and management, 
                specifically targeting conditions such as diabetes, hypertension, and cardiovascular 
                disease that disproportionately affect the community.
              </p>
              <div>
                <h4 className="font-medium mb-2">Rationale for Selection:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                    High prevalence rates identified through community health assessment data
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                    Significant community concern expressed through surveys and focus groups
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                    Availability of evidence-based interventions that can be adapted locally
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                    Alignment with existing community assets and partner organization priorities
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Proposed Program" id="program">
          <p className="text-muted-foreground leading-relaxed mb-6">
            The proposed community health program addresses identified needs while 
            leveraging existing community assets and resources.
          </p>
          
          {/* todo: remove mock functionality - replace with actual program data */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-primary" />
                <CardTitle>Community Wellness Initiative</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">Program Components:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-md bg-muted/50">
                    <h5 className="font-medium text-sm mb-2">Health Education Workshops</h5>
                    <p className="text-sm text-muted-foreground">
                      Monthly community workshops covering nutrition, physical activity, 
                      medication management, and self-monitoring techniques.
                    </p>
                  </div>
                  <div className="p-4 rounded-md bg-muted/50">
                    <h5 className="font-medium text-sm mb-2">Community Health Screenings</h5>
                    <p className="text-sm text-muted-foreground">
                      Quarterly screening events offering blood pressure checks, glucose 
                      monitoring, and health risk assessments.
                    </p>
                  </div>
                  <div className="p-4 rounded-md bg-muted/50">
                    <h5 className="font-medium text-sm mb-2">Peer Support Groups</h5>
                    <p className="text-sm text-muted-foreground">
                      Weekly peer-led support groups for individuals managing chronic 
                      conditions, facilitated by trained community health workers.
                    </p>
                  </div>
                  <div className="p-4 rounded-md bg-muted/50">
                    <h5 className="font-medium text-sm mb-2">Resource Navigation</h5>
                    <p className="text-sm text-muted-foreground">
                      One-on-one assistance connecting participants with healthcare 
                      services, insurance enrollment, and social services.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Utilization of Community Assets:</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge>Community Center Facilities</Badge>
                  <Badge>Faith Organization Meeting Spaces</Badge>
                  <Badge>Local Health Department Support</Badge>
                  <Badge>University Student Volunteers</Badge>
                  <Badge>Healthcare Partner Expertise</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Resource Considerations:</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  The program design acknowledges resource limitations and prioritizes 
                  sustainability through volunteer engagement, in-kind contributions from 
                  partners, and leveraging existing infrastructure. Grant funding will be 
                  pursued for supplies and materials.
                </p>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Community Entry & Engagement" id="engagement">
          <div className="grid md:grid-cols-2 gap-6">
            {/* todo: remove mock functionality - replace with actual engagement data */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Entry Strategies</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">1.</span>
                    Building relationships with identified gatekeepers before program launch
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">2.</span>
                    Attending existing community meetings and events to establish presence
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">3.</span>
                    Partnering with trusted local organizations for introductions and endorsement
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">4.</span>
                    Hiring community members as program staff and health workers
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Organizing Methods</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">1.</span>
                    Forming a community advisory board with diverse representation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">2.</span>
                    Conducting listening sessions to refine program design with community input
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">3.</span>
                    Training community champions to serve as program ambassadors
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">4.</span>
                    Establishing regular feedback mechanisms for continuous improvement
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </ContentSection>
      </div>
    </div>
  );
}
