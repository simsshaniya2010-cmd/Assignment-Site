import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <div>
      <PageHeader 
        title="Contact & Resources"
        subtitle="Get in touch and find additional resources related to this community health project."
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
                    If you have questions or want to collaborate on this project, contact:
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
            <ContentSection title="Selected References" id="references">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <ExternalLink className="h-5 w-5 text-emerald-600" />
                    <CardTitle className="text-lg">APA Citations</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>
                    Center for Independent Living of North Central Florida. (n.d.). <em>About the CIL.</em> 
                    Retrieved from <a href="https://www.cilncf.org/about-us/" className="text-emerald-600 underline" target="_blank" rel="noopener noreferrer">https://www.cilncf.org/about-us/</a>
                  </p>
                  <p>
                    Center for Independent Living of North Central Florida. (n.d.). <em>Services.</em> 
                    Retrieved from <a href="https://www.cilncf.org/services/" className="text-emerald-600 underline" target="_blank" rel="noopener noreferrer">https://www.cilncf.org/services/</a>
                  </p>
                  <p className="pt-2 border-t border-border">
                    Add any course materials or additional citations required by your instructor.
                  </p>
                </CardContent>
              </Card>
            </ContentSection>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-lg bg-muted/50 text-center">
          <p className="text-sm text-muted-foreground">
            This website is formatted to mirror the assignment rubric: combined sections, clear academic focus, 
            accessible language, and in-text APA citation examples. Replace placeholders and add personal 
            reflections or local data before submission.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © [Your Name] — Internship with CILNCF
          </p>
        </div>
      </div>
    </div>
  );
}
