import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutMonograph } from "@/components/AboutMonograph";
import { PipelineModule } from "@/components/PipelineModule";
import { LedgerModule } from "@/components/LedgerModule";
import { CredentialsModule } from "@/components/CredentialsModule";
import { SkillsIndex } from "@/components/SkillsIndex";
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
        <AboutMonograph />
        <PipelineModule />
        <LedgerModule />
        <CredentialsModule />
        <SkillsIndex />
        <FieldNotesModule />
        <ContactModule />
      </main>
      <Footer />
      <ProjectDrawer />
      <ResumeModal />
    </div>
  );
}
