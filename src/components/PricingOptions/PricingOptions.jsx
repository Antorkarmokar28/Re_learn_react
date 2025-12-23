import { use } from "react";
import PricingCard from "../PricingCard/PricingCard";

const PricingOptions = ({ pricingDataPromise }) => {
  const pricingData = use(pricingDataPromise);

  return (
    <div className="container mx-auto p-4 mt-10">
      <h1 className="text-center text-5xl font-semibold mb-20">
        <span className="text-orange-500">Get Our</span> MemberShip
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pricingData.map((pricing) => (
          <PricingCard key={pricing?.planId} pricing={pricing} />
        ))}
      </div>
    </div>
  );
};

export default PricingOptions;
