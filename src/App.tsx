import { ThemeProvider } from './hooks/useTheme'
import Navbar from './components/navigation/Navbar'
import HeroSection from './components/hero/HeroSection'
import ProjectSection from './components/projects/ProjectSection'
import AboutSection from './components/about/AboutSection'

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectSection />
        <AboutSection />
      </main>
    </ThemeProvider>
  )
}
