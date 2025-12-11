import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, ExternalLink, BookOpen } from "lucide-react";

export default function Contact() {
  return (
    <div>
      <PageHeader 
        title="References & Contact"
        subtitle="Project contact information and sources used in this community wellness project."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <ContentSection title="Contact Information" id="contact">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-emerald-600" />
                    <CardTitle className="text-lg">Project Author</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    For questions about this project:
                  </p>
                  <p>
                    <strong>[Your Name]</strong><br />
                    <span className="text-muted-foreground">Email: your.email@example.com</span>
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    (Replace with your actual contact information before publishing)
                  </p>
                </CardContent>
              </Card>
            </ContentSection>
          </div>

          <div>
            <ContentSection title="References" id="references">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-emerald-600" />
                    <CardTitle className="text-lg">Sources</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>
                    Center for Independent Living of North Central Florida. (n.d.). Organization materials and program notes used in this project. (CILNCF, n.d.)
                  </p>
                  <p>
                    FindHelp profile for CILNCF. (n.d.). Retrieved from: <a href="https://www.findhelp.org/provider/center-for-independent-living-of-north-central-florida-(cilncf)--ocala-fl/5867080784019456?postal=32601" className="text-emerald-600 underline break-all" target="_blank" rel="noopener noreferrer">findhelp.org</a> (FindHelp, n.d.)
                  </p>
                  <p>
                    The Philanthropy Hub — CILNCF listing. (n.d.). Retrieved from: <a href="https://www.thephilanthropyhub.org/organizations/center-for-independent-living-of-north-central-florida" className="text-emerald-600 underline break-all" target="_blank" rel="noopener noreferrer">thephilanthropyhub.org</a> (The Philanthropy Hub, n.d.)
                  </p>
                  <p className="pt-2 border-t border-border">
                    All page content and program details were created from project notes, direct observations, and partner lists provided; nothing else was added from other external sources.
                  </p>
                </CardContent>
              </Card>
            </ContentSection>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-lg bg-muted/50 text-center">
          <p className="text-sm text-muted-foreground">
            Project prepared for class. Replace placeholders and add any instructor-required reflections before submission.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © [Your Name]
          </p>
        </div>
      </div>
    </div>
  );
}
