import PolicyCard from "../PolicyCard";

export default function PolicyCardExample() {
  return (
    <div className="max-w-2xl">
      <PolicyCard
        title="Health Worker Certification Policy"
        description="Establish state certification for community health workers with insurance reimbursement."
        pros={[
          "Creates sustainable funding for services",
          "Improves workforce quality standards",
          "Increases access to culturally appropriate care"
        ]}
        cons={[
          "Requires administrative infrastructure",
          "May create barriers for some workers",
          "Initial implementation costs"
        ]}
        feasibility="medium"
      />
    </div>
  );
}
