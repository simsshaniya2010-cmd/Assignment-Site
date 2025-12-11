import InfoCard from "../InfoCard";
import { Heart } from "lucide-react";

export default function InfoCardExample() {
  return (
    <div className="max-w-md">
      <InfoCard
        icon={Heart}
        title="Community Health"
        description="A comprehensive approach to improving health outcomes through collaboration and community engagement."
      />
    </div>
  );
}
