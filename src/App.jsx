import { portfolio } from './data/portfolio';
import { useResumeExists } from './hooks/useResumeExists';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { available: resumeAvailable } = useResumeExists(portfolio.resume.url);

  return (
    <div className="min-h-screen bg-[#07070c] text-slate-100">
      <LoadingScreen
        initials={portfolio.personal.initials}
        name={portfolio.personal.name}
      />
      <ScrollProgress />
      <Navbar
        personal={portfolio.personal}
        navLinks={portfolio.navLinks}
      />

      <main>
        <Hero
          personal={portfolio.personal}
          social={portfolio.social}
          resume={portfolio.resume}
          resumeAvailable={resumeAvailable}
        />
        <About about={portfolio.about} />
        <Skills skills={portfolio.skills} />
        <Education education={portfolio.education} />
        <Experience experience={portfolio.experience} />
        <Projects
          projects={portfolio.projects}
          subtitle={portfolio.projectsSection.subtitle}
        />
        <Certifications
          certifications={portfolio.certifications}
          subtitle={portfolio.certificationsSection.subtitle}
        />
        <Resume
          resume={portfolio.resume}
          resumeAvailable={resumeAvailable}
        />
        <Contact
          contact={portfolio.contact}
          social={portfolio.social}
          personal={portfolio.personal}
        />
      </main>

      <Footer
        personal={portfolio.personal}
        social={portfolio.social}
      />
    </div>
  );
}

