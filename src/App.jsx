import { Suspense } from "react";
import Navbar from "./components/Navbar/Navbar";
import PricingOptions from "./components/PricingOptions/PricingOptions";

const pricingDataPromise = fetch("./pricingData.json").then((res) =>
  res.json()
);

function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <PricingOptions
            pricingDataPromise={pricingDataPromise}
          ></PricingOptions>
        </Suspense>
      </main>
    </>
  );
}

export default App;
