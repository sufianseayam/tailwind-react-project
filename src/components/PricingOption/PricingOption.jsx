import PricingCard from "../PricingCard/PricingCard";
import { use } from "react";    

const PricingOption = ({ pricingPromise }) => {
    const pricingData= use(pricingPromise);
    return (
        <div>
             <h2 className='text-5xl'>Get Our Membership</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {
                    pricingData.map(pricing => <PricingCard
                        key={pricing.id}
                        
                        pricing={pricing}></PricingCard>)
                }
             </div>
        </div>
    );
};

export default PricingOption;