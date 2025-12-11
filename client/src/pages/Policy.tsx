import PageHeader from "@/components/PageHeader";
import ContentSection from "@/components/ContentSection";
import PolicyCard from "@/components/PolicyCard";

export default function Policy() {
  return (
    <div>
      <PageHeader 
        title="Policy Considerations"
        subtitle="Two policy recommendations that could improve community health outcomes, with analysis of benefits, drawbacks, and likelihood of implementation."
      />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ContentSection title="Policy Recommendations" id="recommendations">
          <p className="text-muted-foreground leading-relaxed mb-8">
            The following policy recommendations are informed by community health assessment 
            findings and evidence-based best practices. Each policy is evaluated for its 
            potential impact, advantages and disadvantages, and feasibility of enactment.
          </p>
          
          {/* todo: remove mock functionality - replace with actual policy data */}
          <div className="space-y-8">
            <PolicyCard
              title="Policy 1: Community Health Worker Certification and Reimbursement"
              description="Establish state-level certification standards for community health workers (CHWs) and require Medicaid and commercial insurers to reimburse for CHW services in chronic disease management and prevention programs."
              pros={[
                "Creates sustainable funding mechanism for community-based health services",
                "Professionalizes the CHW workforce and improves quality standards",
                "Increases access to culturally appropriate care in underserved communities",
                "Reduces healthcare costs through prevention and early intervention",
                "Creates employment opportunities within the community"
              ]}
              cons={[
                "Implementation requires significant administrative infrastructure",
                "Certification requirements may create barriers for some community members",
                "Reimbursement rates may not cover full program costs initially",
                "Healthcare system buy-in and integration challenges",
                "Potential for medicalization of community-based approaches"
              ]}
              feasibility="medium"
            />

            <PolicyCard
              title="Policy 2: Healthy Food Access Zone Designation"
              description="Create a municipal designation for 'Healthy Food Access Zones' in underserved areas, providing tax incentives for grocery stores and farmers markets, zoning flexibility for urban agriculture, and grants for community food initiatives."
              pros={[
                "Directly addresses food desert conditions identified in assessment",
                "Economic development benefits for the community",
                "Multiple intervention points (retail, agriculture, community programs)",
                "Builds on successful models in other municipalities",
                "Supports local food systems and entrepreneurship"
              ]}
              cons={[
                "Requires coordination across multiple municipal departments",
                "Tax incentives reduce municipal revenue in short term",
                "May take years to see significant changes in food access",
                "Grocery store recruitment challenges in low-income areas",
                "Ongoing monitoring and enforcement requirements"
              ]}
              feasibility="high"
            />
          </div>
        </ContentSection>

        <div className="border-t border-border my-10" />

        <ContentSection title="Implementation Considerations" id="implementation">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              Successful policy implementation requires sustained advocacy, coalition building, 
              and engagement with decision-makers at local and state levels. Community voice 
              must be centered throughout the policy development process to ensure that enacted 
              policies truly reflect community priorities and needs.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              The community health program described in this project can serve as a demonstration 
              of the need for these policy changes and provide evidence to support advocacy efforts. 
              Building relationships with policymakers and participating in public comment processes 
              are important strategies for advancing these recommendations.
            </p>
          </div>
        </ContentSection>
      </div>
    </div>
  );
}
