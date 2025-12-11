import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Lightbulb, Users, Calendar, CheckCircle2, Wrench, Package, BookOpen, Handshake } from "lucide-react";

export default function HealthProgram() {
  return (
    <div>
      <PageHeader 
        title="Health Issue, Program Plan & Community Engagement"
        subtitle="Details on the selected health focus, the proposed 'Access & Independence Day' program, and strategies for community entry and engagement."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Selected Health Focus & Rationale" id="health-issue">
          <Card className="bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-emerald-600" />
                <CardTitle className="text-xl">Improving Home Access and Independent Living Supports</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Focus:</strong> Improving home access and independent living supports 
                (ramps, DME, short ILS). This focus was chosen because improving physical access yields immediate 
                functional benefit—reducing fall risk and increasing capacity for independent living—and aligns with 
                CILNCF's core services (CILNCF, n.d.).
              </p>
              <div>
                <h4 className="font-medium mb-2">Why This Focus:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-1 shrink-0" />
                    Immediate functional benefit for recipients
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-1 shrink-0" />
                    Reduces fall risk and emergency utilization
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-1 shrink-0" />
                    Increases capacity for independent living
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-1 shrink-0" />
                    Aligns with CILNCF's established core services
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Program Overview — 'Access & Independence Day'" id="program">
          <p className="text-muted-foreground leading-relaxed mb-6">
            A single-day community program combining scheduled ramp builds, a DME clinic (equipment loan/assessment), 
            and short Independent Living Skills (ILS) mini-workshops.
          </p>
          
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-emerald-600" />
                <CardTitle>Core Program Features</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-emerald-600" />
                    <h5 className="font-medium text-sm">Pre-Event Intake</h5>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Pre-event intake and eligibility screening coordinated with CILNCF staff and peer leaders.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench className="h-4 w-4 text-emerald-600" />
                    <h5 className="font-medium text-sm">Ramp Installations</h5>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Ramp installations by volunteer crews (with professional oversight) for approved recipients.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="h-4 w-4 text-emerald-600" />
                    <h5 className="font-medium text-sm">DME Clinic</h5>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    DME clinic that redistributes safe, refurbished equipment from a CIL-run closet.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="h-4 w-4 text-emerald-600" />
                    <h5 className="font-medium text-sm">ILS Mini-Workshops</h5>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    ILS mini-workshops covering self-advocacy, benefits navigation, and home safety.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="How the Program Uses Assets & Meets Needs" id="assets-use">
          <p className="text-muted-foreground leading-relaxed">
            The program leverages CILNCF's equipment closet, peer leadership, volunteer labor, and HSHT partnerships 
            to deliver services with low client cost and measurable outputs (ramps built, equipment loans, workshop attendance).
          </p>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Community Entry & Engagement Strategies" id="engagement">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Handshake className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-lg">Entry Strategies</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">1.</span>
                    Co-host planning meetings with CILNCF staff and peer leaders before public outreach
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">2.</span>
                    Attend existing ILS/peer support meetings to listen and recruit participants
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-lg">Engagement Methods</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">3.</span>
                    Create accessible outreach materials (plain language, large print, ASL video summaries)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">4.</span>
                    Use participatory planning: consumers help set eligibility and recipient prioritization criteria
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
