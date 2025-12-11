import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Heart, BarChart3, Users, MessageSquare, AlertCircle } from "lucide-react";

export default function Empowerment() {
  return (
    <div>
      <PageHeader 
        title="Empowerment, Cultural Humility & Evaluation"
        subtitle="Approaches to centering consumer decision-making, ensuring accessibility, and measuring program success."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Empowerment Strategies" id="empowerment">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-emerald-600" />
                <CardTitle className="text-lg">Consumer-Centered Approach</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The project centers consumer decision-making by involving peer leaders in planning, 
                training community members as peer navigators, and providing ILS trainings that build 
                self-advocacy and resource navigation skills.
              </p>
              <ul className="space-y-2 pl-4">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Peer leaders participate in program planning and decision-making
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Community members trained as peer navigators
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  ILS trainings build self-advocacy and resource navigation skills
                </li>
              </ul>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Cultural Humility & Accessibility" id="cultural-humility">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Co-Design</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>
                  Co-design with peer leaders and allow feedback loops before, during, 
                  and after the event to ensure community voices guide program development.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Accessible Communication</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>
                  Provide ASL interpretation, plain-language materials, and multiple 
                  communication channels to ensure broad accessibility.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Volunteer Training</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>
                  Train volunteers in disability etiquette, consent, and trauma-informed 
                  home visits to ensure respectful interactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Evaluation: Measuring Success & Learning from Failure" id="evaluation">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-emerald-600" />
                <CardTitle>Evaluation Framework</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Quantitative Indicators</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Number of ramps completed
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      DME loans processed
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      ILS workshop attendance
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Volunteer hours contributed
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Referrals made to other services
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Qualitative Indicators</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Accessible satisfaction surveys
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Short recipient interviews
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Peer-leader debriefs
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h4 className="font-medium mb-3">Using Results</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Results will be used to adjust eligibility criteria, frequency, or scope of the program 
                  and to pursue funding for scale-up. Both successes and limitations will be documented 
                  and shared with CILNCF staff and community partners.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <CardTitle className="text-base">Process Notes</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                All data collection tools will be accessible (large print, phone intake, or ASL where needed). 
                Evaluation findings will be summarized and shared with CILNCF staff and community partners 
                in accessible formats.
              </p>
            </CardContent>
          </Card>
        </ContentSection>
      </div>
    </div>
  );
}
