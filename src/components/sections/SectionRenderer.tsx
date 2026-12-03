import type { ComponentType } from 'react';
import type { SectionId } from '../../config/portfolio.config';
import About from './About';
import Contact from './Contact';
import Experience from './Experience';
import Home from './Home';
import Projects from './Projects';
import Services from './Services';
import Skills from './Skills';

export const sectionComponents: Record<SectionId, ComponentType> = {
  home: Home,
  about: About,
  projects: Projects,
  skills: Skills,
  experience: Experience,
  services: Services,
  contact: Contact,
};
