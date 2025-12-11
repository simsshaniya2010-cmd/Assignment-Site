import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Heart, BarChart3, Users, Globe, CheckSquare } from "lucide-react";

export default function Empowerment() {
  return (
    <div>
      <PageHeader 
        title="Empowerment, Cultural Humility & Evaluation"
        subtitle="Approaches to community empowerment, culturally humble practice, and methods for measuring program success and limitations."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Community Empowerment" id="empowerment">
          <p className="text-muted-foreground leading-relaxed mb-6">
            The program is designed to empower community members and support self-determination 
            in health decision-making and community development.
          </p>
          
          {/* todo: remove mock functionality - replace with actual empowerment data */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Building Capacity</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p className="leading-relaxed">
                  The program invests in developing community member skills and knowledge 
                  that extend beyond the immediate health intervention:
                </p>
                <ul className="space-y-2 pl-4">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Training community health workers from within the community
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Developing leadership skills among program participants
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Creating peer educator networks for sustainable knowledge sharing
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Shared Decision-Making</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p className="leading-relaxed">
                  Community members are involved as equal partners in all aspects 
                  of program planning and implementation:
                </p>
                <ul className="space-y-2 pl-4">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Community advisory board with voting authority on key decisions
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Regular community forums for input and feedback
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Transparent communication about resources and constraints
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Cultural Humility & Accessibility" id="cultural-humility">
          <p className="text-muted-foreground leading-relaxed mb-6">
            Culturally humble practice requires ongoing self-reflection, recognition of power 
            imbalances, and commitment to learning from community members.
          </p>
          
          {/* todo: remove mock functionality - replace with actual cultural humility data */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Respectful Engagement</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Approaches to ensure respectful community interactions:</p>
                <ul className="space-y-1 pl-4">
                  <li>• Active listening without assumptions</li>
                  <li>• Recognition of community expertise</li>
                  <li>• Acknowledgment of historical context</li>
                  <li>• Flexibility in program approaches</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Language & Culture</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Strategies for cultural and linguistic accessibility:</p>
                <ul className="space-y-1 pl-4">
                  <li>• Materials in community languages</li>
                  <li>• Culturally appropriate messaging</li>
                  <li>• Bilingual program staff</li>
                  <li>• Cultural advisors for guidance</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <CheckSquare className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Physical Accessibility</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Ensuring programs are accessible to all:</p>
                <ul className="space-y-1 pl-4">
                  <li>• ADA-compliant venue selection</li>
                  <li>• Transportation assistance options</li>
                  <li>• Childcare during program events</li>
                  <li>• Flexible scheduling options</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Measuring Success & Limitations" id="evaluation">
          <p className="text-muted-foreground leading-relaxed mb-6">
            A comprehensive evaluation plan will assess program effectiveness, identify 
            areas for improvement, and share findings with the community.
          </p>
          
          {/* todo: remove mock functionality - replace with actual evaluation data */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <CardTitle>Evaluation Framework</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Process Measures</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Number of participants enrolled and retained
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Program session attendance rates
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Participant satisfaction scores
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Community partner engagement levels
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Outcome Measures</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Changes in health knowledge and behaviors
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Clinical indicator improvements (e.g., blood pressure)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Healthcare utilization patterns
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Community capacity development indicators
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h4 className="font-medium mb-3">Sharing Results</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Evaluation findings will be shared with the community through accessible 
                  reports, community presentations, and advisory board discussions. Results 
                  will inform collaborative decision-making about program modifications and 
                  future directions. Both successes and limitations will be transparently 
                  communicated to support continuous improvement and maintain community trust.
                </p>
              </div>
            </CardContent>
          </Card>
        </ContentSection>
      </div>
    </div>
  );
}
