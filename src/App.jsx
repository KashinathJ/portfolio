import AuroraFlow from './components/AuroraFlow';
import MouseGlowSpot from './components/MouseGlowSpot';
import { MouseGlowProvider } from './context/MouseGlowContext';
import Hero from './components/Hero';
import NavSidebar from './components/NavSidebar';
import StatsBar from './components/StatsBar';
import Summary from './components/Summary';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import SkillsVisualizer from './components/SkillsVisualizer';
import AchievementsLeadership from './components/AchievementsLeadership';
import ResearchCertifications from './components/ResearchCertifications';
import Hobbies from './components/Hobbies';
import SoftSkills from './components/SoftSkills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <AuroraFlow />
      <MouseGlowProvider>
        <MouseGlowSpot />
        <NavSidebar />
      <main className="lg:pl-24">
        {/* 1. Self intro: greetings, basic intro, contact info */}
        <Hero />
        <StatsBar />
        <Summary />
        {/* 2. Experience */}
        <Experience />
        {/* 3. Education */}
        <Education />
        {/* 4. Projects */}
        <Projects />
        {/* 5. Skill Visualizer (6 boxes) */}
        <SkillsVisualizer />
        {/* 6. Achievements & Leadership */}
        <AchievementsLeadership />
        {/* 7. Research & Certifications */}
        <ResearchCertifications />
        {/* 8. Hobbies */}
        <Hobbies />
        <SoftSkills />
        {/* 7. Get in Touch (final) */}
        <Contact />
      </main>
      </MouseGlowProvider>
    </div>
  );
}

export default App;
