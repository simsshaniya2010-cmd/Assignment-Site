import HeroSection from "@/components/HeroSection";
import ContentSection from "@/components/ContentSection";
import InfoCard from "@/components/InfoCard";
import { Users, MapPin, Heart, Target } from "lucide-react";

export default function Home() {
  return (
    <div>
      <HeroSection />
      
      <div className="max-w-6xl mx-auto px-6 py-16">
        <ContentSection title="About This Project" id="about">
          <p className="text-muted-foreground leading-relaxed">
            This website presents a comprehensive community health assessment and program proposal 
            developed as part of a semester-long project. The project examines a specific community's 
            health needs, identifies existing assets and stakeholders, and proposes evidence-based 
            interventions to address priority health concerns.
          </p>
        </ContentSection>

        <div className="border-t border-border my-8" />

        <ContentSection title="Community Definition" id="definition">
          <p className="text-muted-foreground leading-relaxed mb-6">
            Our focus community is defined by shared geographic boundaries, cultural connections, 
            and common health challenges. This community-based approach allows for targeted 
            interventions that respect local context and leverage existing social networks.
          </p>
          {/* todo: remove mock functionality - replace with actual community definition */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <InfoCard
              icon={MapPin}
              title="Geographic Boundaries"
              description="The community encompasses a defined geographic region with specific demographic and socioeconomic characteristics that influence health outcomes."
            />
            <InfoCard
              icon={Users}
              title="Population Diversity"
              description="The community includes diverse populations across age, ethnicity, and socioeconomic status, each with unique health needs and perspectives."
            />
            <InfoCard
              icon={Heart}
              title="Shared Health Concerns"
              description="Community members share common health challenges that can be addressed through collective action and coordinated interventions."
            />
            <InfoCard
              icon={Target}
              title="Project Focus"
              description="This project targets specific, addressable health issues while building on community strengths and existing resources."
            />
          </div>
        </ContentSection>

        <div className="border-t border-border my-8" />

        <ContentSection title="Key Characteristics" id="characteristics">
          <div className="space-y-4 text-muted-foreground">
            {/* todo: remove mock functionality - replace with actual characteristics */}
            <p className="leading-relaxed">
              <strong className="text-foreground">Population:</strong> The community represents a diverse 
              population with varying health literacy levels, access to care, and social determinants of health.
            </p>
            <p className="leading-relaxed">
              <strong className="text-foreground">Strengths:</strong> Strong social cohesion, existing 
              community organizations, and engaged local leadership provide a foundation for health improvement efforts.
            </p>
            <p className="leading-relaxed">
              <strong className="text-foreground">Challenges:</strong> The community faces barriers including 
              limited healthcare access, socioeconomic constraints, and environmental health concerns that 
              impact overall wellbeing.
            </p>
          </div>
        </ContentSection>
      </div>
    </div>
  );
}
