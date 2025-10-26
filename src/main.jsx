import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './Nav.jsx'
import HeroSection from './Hero.jsx'
import Features from './Features.jsx'
import Body from './Body.jsx'
import About from './About.jsx'
import Team from './Team.jsx'
import Blog from './Blog.jsx'
import Contact from './Contact.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <HeroSection />
    <Features />
    <Body />
    <About />
    <Team />
    <Blog />
    <Contact />
  </StrictMode>
);
