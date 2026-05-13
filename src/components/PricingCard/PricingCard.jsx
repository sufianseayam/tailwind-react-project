import PricingFeature from "./PricingFeature";


const PricingCard = ({ pricing }) => {
    const { name, price,features } = pricing;

    return (
        <div className="border bg-amber-700 rounded-2xl p-5">
            {/* card header */}
           <div>
            <h1 className="text-7xl">{name}</h1>
            <h4 className="text-5xl">{price}</h4>

           </div>
         
         {/* card body   */}
         <div>
          {
            features.map((feature, index) => <PricingFeature key={index} feature={feature}></PricingFeature>)
          }
         </div>
         <button className="btn w-full">Subscribe</button>
        </div>
    );
};

export default PricingCard;