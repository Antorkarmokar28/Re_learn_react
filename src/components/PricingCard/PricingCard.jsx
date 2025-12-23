import { Check } from "lucide-react";
import FeatureList from "./FeatureList";

const PricingCard = ({ pricing }) => {
  console.log(pricing);
  const { planName, price, currency, duration, facilities, features } = pricing;
  return (
    <div className="p-6 rounded-2xl border border-orange-500 shadow-2xl">
      <div className="space-y-6">
        {/* card header */}
        <h2 className="text-4xl font-semibold text-center">{planName}</h2>
        <h3 className="text-3xl font-semibold text-center text-orange-500">
          {price} {currency}
        </h3>
        <h3 className="text-3xl font-semibold text-center">{duration}</h3>
        {/* card body */}
        <div>
          <h3 className="text-2xl font-semibold">
            Our Most Popular facilities:
            <span className="flex gap-3 items-center text-sm">
              <Check className="text-orange-500" /> Storage:
              {facilities?.storage}
            </span>
            <span className="flex gap-3 items-center text-sm">
              <Check className="text-orange-500" /> Devices:
              {facilities?.devices}
            </span>
            <span className="flex gap-3 items-center text-sm">
              <Check className="text-orange-500" /> Support Time:
              {facilities?.supportTime}
            </span>
          </h3>
          <h3 className="text-2xl font-semibold mt-10">
            Our Most Popular Features:
          </h3>
          <ul>
            {features.map((feature, index) => (
              <FeatureList key={index} feature={feature}></FeatureList>
            ))}
          </ul>
        </div>
        {/* card footer */}
        <button className="btn w-full">Subscribe</button>
      </div>
    </div>
  );
};

export default PricingCard;
