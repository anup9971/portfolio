import Image from "next/image";
import PortfolioHero from "./componets/home/PortfolioHero";
import WhoWeAre from "./componets/home/WhoWeAre";
import WhatWeDo from "./componets/home/WhatWeDo";
import GbpEnablement from "./componets/home/GbpEnablement";
import WebsiteEnablement from "./componets/home/WebsiteEnablement";
import ScalabilityGovernance from "./componets/home/ScalabilityGovernance";
import ComplianceFirst from "./componets/home/ComplianceFirst";
import EngagementPhilosophy from "./componets/home/EngagementPhilosophy";
import WhyPGC from "./componets/home/WhyPGC";


export default function Home() {
  return (
    <>
     <PortfolioHero/>
     <WhoWeAre/>
     <WhatWeDo/>
     <GbpEnablement/>
     <WebsiteEnablement/>
     <ScalabilityGovernance/>
     <ComplianceFirst/>
     <EngagementPhilosophy/>
     <WhyPGC/>
    </>
  );
}
