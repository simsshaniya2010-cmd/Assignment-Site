import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Lightbulb, Calendar, Users, Eye, Palette, DollarSign, Megaphone } from "lucide-react";

export default function HealthProgram() {
  return (
    <div>
      <PageHeader 
        title="3. Health Issue & Program Plan"
        subtitle="Details on the project focus, Community Wellness Wednesdays program model, and community entry strategies."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Project Focus" id="focus">
          <Card className="bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-emerald-600" />
                <CardTitle className="text-xl">Building Independence Wellness and Life Skills</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                The project focuses on <strong className="text-foreground">building independence wellness and life skills</strong> through 
                short, structured programs that target one need per week — the same model used in Community Wellness Wednesdays 
                (e.g., habit-building activities, independent living skill sessions, employment readiness topics).
              </p>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Program Model — Community Wellness Wednesdays" id="program">
          <p className="text-muted-foreground leading-relaxed mb-6">
            A weekly wellness program designed to address one specific need per session, keeping participants 
            comfortable and engaged through predictable, structured activities.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Design Principle</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                One specific, established need per session so participants know what to expect and remain comfortable and engaged.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Core Activities</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Wheel of Habits, Team Relay (adapted), Habit Mapping, Human Board Game — each adaptable to different ability levels.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Eye className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Accessibility</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                ASL interpretation, plain language materials, large print, and multiple engagement options (verbal, visual, tactile).
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Resource Approach</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Low-cost, donation-supplied materials; volunteers and student partners (UF, Santa Fe, HSHT) provide labor and skills; micro-grants or internal funds cover critical participant needs.
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Community Entry & Outreach" id="outreach">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Megaphone className="h-5 w-5 text-emerald-600" />
                <CardTitle>Outreach Strategies</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Entry is built on consistent community involvement:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Attending events, seminars, and neighborhood outreach
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Social media and word-of-mouth promotion
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Co-hosting with trusted community partners
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  In-person presence and partnership networks to recruit and maintain participation
                </li>
              </ul>
            </CardContent>
          </Card>
        </ContentSection>
      </div>
    </div>
  );
}
