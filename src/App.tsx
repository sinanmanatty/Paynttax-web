import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { ProblemSolution } from './components/sections/ProblemSolution';
import { ERPEcosystem } from './components/sections/ERPEcosystem';
import { CoreModules } from './components/sections/CoreModules';
import { FeatureHighlights } from './components/sections/FeatureHighlights';
import { Benefits } from './components/sections/Benefits';
import { UseCases } from './components/sections/UseCases';
import { HowItWorks } from './components/sections/HowItWorks';
import { SecurityControl } from './components/sections/SecurityControl';
import { Comparison } from './components/sections/Comparison';
import { FAQ } from './components/sections/FAQ';
import { FinalCTA } from './components/sections/FinalCTA';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-slate-800">
      <Navbar />
      
      <main className="flex-grow pt-16">
        <Hero />
        <ProblemSolution />
        <ERPEcosystem />
        <CoreModules />
        <FeatureHighlights />
        <Benefits />
        <UseCases />
        <HowItWorks />
        <SecurityControl />
        <Comparison />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
