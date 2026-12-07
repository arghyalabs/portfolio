import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsStrip } from "@/components/HighlightsStrip";
import { AboutMonograph } from "@/components/AboutMonograph";
import { ScientificWorkflowInfographic } from "@/components/ScientificWorkflowInfographic";
import { PipelineModule } from "@/components/PipelineModule";
import { LedgerModule } from "@/components/LedgerModule";
import { CredentialsModule } from "@/components/CredentialsModule";
import { SkillsIndex } from "@/components/SkillsIndex";
import { CareerInterestsStrip } from "@/components/CareerInterestsStrip";
import { FieldNotesModule } from "@/components/FieldNotesModule";
import { ContactModule } from "@/components/ContactModule";
import { Footer } from "@/components/Footer";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { ResumeModal } from "@/components/ResumeModal";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HighlightsStrip />
        <AboutMonograph />
        <ScientificWorkflowInfographic />
        <PipelineModule />
        <LedgerModule />
        <CredentialsModule />
        <SkillsIndex />
        <CareerInterestsStrip />
        <FieldNotesModule />
        <ContactModule />
      </main>
      <Footer />
      <ProjectDrawer />
      <ResumeModal />
    </div>
  );
}
