import { Check } from "lucide-react";

const FeatureList = ({ feature }) => {
  return (
    <li className="flex gap-3">
      <Check className="text-orange-500" />
      {feature}
    </li>
  );
};

export default FeatureList;
