import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, MapPin, Users, Briefcase, Heart, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center bg-gradient-to-br from-emerald-50 via-background to-teal-50 dark:from-emerald-950/20 dark:via-background dark:to-teal-950/20">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm mb-6">
              <span>Class Project</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight" data-testid="text-hero-title">
              Community Wellness & Independence
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Prepared by: [Your Name]
            </p>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-description">
              A program plan for people seeking independence in North Central Florida. 
              This project explores community needs, assets, and wellness programming strategies.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/needs-assets">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" data-testid="button-explore">
                  Explore the Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/policy">
                <Button variant="outline" size="lg" data-testid="button-policy">
                  View Policy Ideas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <div className="max-w-6xl mx-auto px-6 py-16">
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">1. Community Overview</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Community Definition</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    The population served includes people with disabilities and people without disabilities who seek 
                    support for independence, employment, life skills, or resource navigation across North Central Florida. 
                    This community is defined by shared needs for independence, access, and connections to services.
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800">
              <CardHeader>
                <CardTitle className="text-lg">Quick Facts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Mission: Empower people to achieve goals for independence
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Structure: Consumer-controlled, non-residential 501(c)(3) serving 16 counties
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Programs: ILS, equipment closet, travel training, employment support, Community Wellness Wednesdays
                  </li>
                </ul>
                <p className="text-xs text-muted-foreground mt-4">
                  Content based on project notes and partner lists.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h3 className="text-xl font-semibold mb-4">Who is Included / Not Included</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-emerald-700 dark:text-emerald-400">Included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    People with visible or invisible disabilities
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Residents seeking job support, housing or benefit navigation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Youth transitioning from school to work
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Under- or unemployed individuals seeking stability
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-muted-foreground">Not Included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    People who already have sufficient independence resources and are not seeking support
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Those needing acute medical or long-term residential care (CIL is non-residential)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-6">Project Focus Areas</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="text-center p-6">
              <MapPin className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">16 Counties</h4>
              <p className="text-sm text-muted-foreground">North-Central Florida service area</p>
            </Card>
            <Card className="text-center p-6">
              <Users className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">43 Years</h4>
              <p className="text-sm text-muted-foreground">Serving the community</p>
            </Card>
            <Card className="text-center p-6">
              <Briefcase className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">Employment</h4>
              <p className="text-sm text-muted-foreground">Job readiness and support</p>
            </Card>
            <Card className="text-center p-6">
              <Calendar className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">CW Wednesdays</h4>
              <p className="text-sm text-muted-foreground">Weekly wellness programs</p>
            </Card>
          </div>
        </section>

        <p className="text-sm text-muted-foreground mt-8 pt-6 border-t border-border">
          In-text citations: (Center for Independent Living of North Central Florida [CILNCF], n.d.; FindHelp, n.d.; The Philanthropy Hub, n.d.)
        </p>
      </div>
    </div>
  );
}
