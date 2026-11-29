import ContactForm from '../components/ContactForm';
import PixelIcon from '../components/PixelIcon';
import ScenePanel from '../components/ScenePanel';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, mailto, resume } from '../data/socialLinks';

export default function Contact() {
  return (
    <ScenePanel id="contact" eyebrow="Join My Server" title="Contact" className="panel--contact">
        <p className="panel__text">
          Have a backend, AI or automation project in mind? Send a message and I&apos;ll get back to you.
        </p>

        <ul className="server-list">
          <li>
            <a className="server" href={mailto()}>
              <span className="slot slot--sm"><PixelIcon name="envelope" size={24} /></span>
              <span><strong>Email</strong><span className="server__motd">{EMAIL}</span></span>
              <span className="server__ping" aria-hidden="true">▮▮▮▮</span>
            </a>
          </li>
          <li>
            <a className="server" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <span className="slot slot--sm"><PixelIcon name="chest" size={24} /></span>
              <span><strong>GitHub</strong><span className="server__motd">Repositories and code</span></span>
              <span className="server__ping" aria-hidden="true">▮▮▮▮</span>
            </a>
          </li>
          <li>
            <a className="server" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <span className="slot slot--sm"><PixelIcon name="compass" size={24} /></span>
              <span><strong>LinkedIn</strong><span className="server__motd">Let&apos;s connect</span></span>
              <span className="server__ping" aria-hidden="true">▮▮▮▮</span>
            </a>
          </li>
          <li>
            <a className="server" href={resume.href} target="_blank" rel="noreferrer">
              <span className="slot slot--sm"><PixelIcon name="scroll" size={24} /></span>
              <span><strong>Resume</strong><span className="server__motd">PDF</span></span>
              <span className="server__ping" aria-hidden="true">▮▮▮▮</span>
            </a>
          </li>
        </ul>

        <ContactForm />

      <footer className="credits">
        <p>© {new Date().getFullYear()} Parineet Kakde · Built block by block with React</p>
        <p>Not affiliated with Mojang or Microsoft.</p>
      </footer>
    </ScenePanel>
  );
}
