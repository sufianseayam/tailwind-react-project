// import DaisyNav from "./components/DaisyNav/DaisyNav";
import { Suspense } from 'react';
import './App.css'
import Navbar from "./components/DaisyNav/NavBar/Navbar";
import PricingOption from './components/PricingOption/PricingOption';
import ResultChart from './components/ResultChart/ResultChart';
const pricingPromise = fetch('pricingDta.json').then(res => {
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
}).catch(err => {
  console.error("Fetch error in App.jsx:", err);
  throw err;
});


import ErrorBoundary from './components/ErrorBoundary';

function App() {
 

  return (
    <>
<header>
  <Navbar> </Navbar>
{/* <DaisyNav> </DaisyNav> */}
</header>

<main>
<ErrorBoundary>
  <Suspense fallback={<div>Loading...</div>}>
    <PricingOption pricingPromise={pricingPromise}> </PricingOption>
  </Suspense> 
</ErrorBoundary>


<ResultChart> </ResultChart>  
</main>

<footer>

</footer>
    </>
  )
}

export default App
