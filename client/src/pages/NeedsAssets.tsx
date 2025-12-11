import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Heart, Car, Wrench, Laptop, Brain, AlertTriangle, Building2, Users } from "lucide-react";

export default function NeedsAssets() {
  return (
    <div>
      <PageHeader 
        title="2. Needs of the Community"
        subtitle="An analysis of primary community needs, how they were identified, barriers to access, and existing organizational assets."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Primary Needs" id="needs">
          <p className="text-muted-foreground leading-relaxed mb-6">
            These needs reflect observations from program planning and volunteering, recurring consumer requests, 
            and partner referrals:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Employment Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Employment and job-readiness support (resumes, interview prep, job retention)
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Independence Skills</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Daily living & independence skills (budgeting, time management, self-advocacy)
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Car className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Transportation</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Accessible transportation and paratransit screening support
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Wrench className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Equipment & Access</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Durable medical equipment and home accessibility (ramps, mobility aids)
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Laptop className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Digital Literacy</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Technology access and digital literacy for applications, telehealth, and job searches
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Brain className="h-5 w-5 text-emerald-600" />
                  <CardTitle className="text-base">Mental Wellness</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Mental wellness supports to address isolation and stress
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="How Needs Were Identified" id="identification">
          <p className="text-muted-foreground leading-relaxed">
            These needs reflect: observations from program planning and volunteering (Community Wellness Wednesdays), 
            recurring consumer requests, reliance on donated materials, staff/peer feedback, and partner referrals. 
            Experience designing weekly programs that address one established need at a time directly informed this list.
          </p>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Environmental & Resource Barriers" id="barriers">
          <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
            <CardHeader>
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <CardTitle className="text-lg">Key Barriers</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">1.</span>
                  <span><strong>Chronic underfunding</strong> — programs rely on grants, donations, and fundraisers; staff/interns sometimes purchase supplies personally.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">2.</span>
                  <span><strong>Large geographic area</strong> — 16 counties increases transportation and access challenges.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">3.</span>
                  <span><strong>Limited resources</strong> — inconsistent access to interpreters, adaptive tech, or reliable DME supply.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Community & Organizational Assets" id="assets">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-emerald-600" />
                <CardTitle className="text-lg">Available Assets</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Consumer-driven staff and board with lived experience
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Long-standing regional credibility (43 years serving the area)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Partnerships with UF, Santa Fe College, Division of Blind Services, The Able Trust, local counties and high schools
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  Durable Medical Equipment closet and volunteer ramp teams
                </li>
              </ul>
            </CardContent>
          </Card>
        </ContentSection>
      </div>
    </div>
  );
}
