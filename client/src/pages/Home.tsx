import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, MapPin, Users, Wrench, Heart } from "lucide-react";

export default function Home() {
  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center bg-gradient-to-br from-emerald-50 via-background to-teal-50 dark:from-emerald-950/20 dark:via-background dark:to-teal-950/20">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm mb-6">
              <span>CILNCF Internship Project</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight" data-testid="text-hero-title">
              Community Health Project
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Prepared by: [Your Name]
            </p>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-description">
              A semester project exploring community health needs, assets, and program strategies 
              developed during an internship with the Center for Independent Living of North Central Florida (CILNCF).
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
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">Community Overview</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Community Definition</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Definition:</strong> People with disabilities living in the 
                    North-Central Florida region served by the Center for Independent Living of North Central Florida (CILNCF). 
                    The service area includes 16 counties and supports a cross-disability population with a mix of urban 
                    and rural needs (Center for Independent Living of North Central Florida [CILNCF], n.d.).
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
                    Organization: CILNCF (consumer-directed, non-residential)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Services: advocacy, ILS, ramp/repair, DME closet, peer support
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Geography: 16 counties in North-Central Florida
                  </li>
                </ul>
                <p className="text-xs text-muted-foreground mt-4">
                  Source: CILNCF public materials (CILNCF, n.d.)
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h3 className="text-xl font-semibold mb-4">Who is Included / Excluded</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-emerald-700 dark:text-emerald-400">Included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Residents with physical, sensory, cognitive, or developmental disabilities within CILNCF's 16-county region
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    Youth transitioning from school to work and adults seeking independent living supports
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-muted-foreground">Excluded</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    Individuals outside the 16-county service area
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    People requiring residential long-term institutional care (CILNCF is non-residential)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-6">Project Overview</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="text-center p-6">
              <MapPin className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">16 Counties</h4>
              <p className="text-sm text-muted-foreground">North-Central Florida service area</p>
            </Card>
            <Card className="text-center p-6">
              <Users className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">Cross-Disability</h4>
              <p className="text-sm text-muted-foreground">Serving diverse disability populations</p>
            </Card>
            <Card className="text-center p-6">
              <Wrench className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">Home Access</h4>
              <p className="text-sm text-muted-foreground">Ramps, modifications, and DME</p>
            </Card>
            <Card className="text-center p-6">
              <Heart className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
              <h4 className="font-medium mb-2">Peer Support</h4>
              <p className="text-sm text-muted-foreground">Consumer-directed services</p>
            </Card>
          </div>
        </section>

        <p className="text-sm text-muted-foreground mt-8 pt-6 border-t border-border">
          In-text APA citation: (Center for Independent Living of North Central Florida [CILNCF], n.d.)
        </p>
      </div>
    </div>
  );
}
