import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Heart, BarChart3, Users, MessageSquare, AlertCircle, ClipboardList } from "lucide-react";

export default function Empowerment() {
  return (
    <div>
      <PageHeader 
        title="4. Empowerment, Cultural Humility & Evaluation"
        subtitle="Strategies for participant empowerment, cultural humility practices, and methods for measuring program success."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Empowerment Strategies" id="empowerment">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Participatory Planning</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Participants and peer leaders help set weekly topics and priorities, ensuring programming 
                reflects actual community needs.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Skill-Building Focus</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Activities teach practical independence skills (e.g., applying for jobs, travel training, self-advocacy).
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Peer Navigation</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Train participants as peer navigators to support outreach and follow-up with other community members.
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Cultural Humility & Staffing" id="cultural-humility">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-emerald-600" />
                <CardTitle className="text-lg">Approach to Cultural Humility</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground leading-relaxed">
              <p>
                CIL requires cultural humility modules for interns and recruits staff with lived experience; 
                these practices shape respectful programming and stronger trust with community members.
              </p>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Evaluation & Feedback" id="evaluation">
          <p className="text-muted-foreground mb-6">Measures used (or would be used) to assess program effectiveness:</p>
          
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-emerald-600" />
                <CardTitle>Evaluation Methods</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Quantitative Measures</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Participation counts and attendance tracking
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Process metrics (materials used, volunteer hours, intake-to-service time)
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Qualitative Measures</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Short, accessible participant surveys and conversational feedback
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      Qualitative debriefs with peer leaders and partner organizations
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <CardTitle className="text-base">Important Note</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                All evaluation instruments are adapted for accessibility (phone intake, large print, or ASL as needed).
              </p>
            </CardContent>
          </Card>
        </ContentSection>
      </div>
    </div>
  );
}
