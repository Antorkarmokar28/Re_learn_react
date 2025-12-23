const PricingCard = ({ pricing }) => {
  const { planName, price, currency, duration, facilities, features } = pricing;
  return (
    <div className="p-6 rounded-2xl border border-orange-500">
      <div className="space-y-6">
        {/* card header */}
        <h2 className="text-4xl font-semibold text-center">{planName}</h2>
        <h3 className="text-3xl font-semibold text-center">
          {price} {currency}
        </h3>
      </div>
    </div>
  );
};

export default PricingCard;
