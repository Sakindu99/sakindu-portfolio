import Image from 'next/image';
import { Navigation, MotionEnhancer } from '@/components/navigation';
import { ProjectGallery } from '@/components/project-gallery';
import { EducationCard } from '@/components/education-card';
import { ContactEmail } from '@/components/contact-email';
import { SmallIcon, SystemsArtwork } from '@/components/illustrations';
import { education, experiences, interests, milestones, profile, research, skills } from '@/content/portfolio';

function SectionHeading({eyebrow, children, description}: {eyebrow: string; children: React.ReactNode; description?: string}) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{children}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}

function ExternalLink({href, children, className = ''}: {href: string; children: React.ReactNode; className?: string}) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}

export default function Portfolio() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navigation/>
    <main id="main-content">
      <section id="home" className="hero shell" aria-labelledby="hero-title">
        <div className="hero-topline"><span>DATA · SOFTWARE · INTELLIGENT SYSTEMS</span><span className="location"><SmallIcon name="pin"/>{profile.location}</span></div>
        <div className="hero-grid">
          <div className="hero-copy"><p className="eyebrow hello">HELLO, I’M</p><h1 id="hero-title"><span>Sakindu Nivein </span><span>Rathnasiri<span className="name-period">.</span></span></h1><p className="hero-subtitle">{profile.headline}</p><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><a href="#work" className="button button-dark">Explore my work</a><ExternalLink href={profile.github} className="button button-quiet"><SmallIcon name="github"/> View GitHub</ExternalLink></div></div>
          <SystemsArtwork/>
        </div>
        <div className="hero-foot"><p>Thoughtful engineering.<br/><em>Useful outcomes.</em></p><a href="#research" className="research-teaser"><span className="research-seal">ICAC<br/><strong>2026</strong></span><span><span className="eyebrow">A NEW RESEARCH MILESTONE</span><strong>Trustworthy AI research, accepted at IEEE ICAC 2026.</strong><span className="teaser-link">Explore the research</span></span></a></div>
      </section>

      <section id="about" className="section shell about-section" aria-labelledby="about-title" data-reveal>
        <div className="about-intro"><p className="eyebrow">THE PERSON BEHIND THE WORK</p><h2 id="about-title">Curiosity is<br/>the <em>common thread.</em></h2><div className="about-mark" aria-hidden="true"><span/><span/><span/></div></div>
        <div className="about-copy">{profile.about.map((paragraph, i)=><p key={i}>{paragraph}</p>)}<a className="text-link" href="#education">My academic foundation <SmallIcon name="plus"/></a></div>
        <div className="about-principles"><span>Understand the problem.</span><span>Connect the pieces.</span><span>Build something useful.</span></div>
      </section>

      <section id="experience" className="experience-section section" aria-labelledby="experience-title">
        <div className="shell"><SectionHeading eyebrow="EXPERIENCE" description="From the factory floor to enterprise systems. Practical work, shaped by real business needs."><span id="experience-title">Where ideas meet<br/><em>the real world.</em></span></SectionHeading>
          <div className="experience-list">{experiences.map((experience, i)=><article className="experience-entry" key={experience.company} data-reveal>
            <div className="experience-identity"><span className="company-mark"><Image className="company-logo" src={experience.logo.src} width={experience.logo.width} height={experience.logo.height} alt={`${experience.company} logo`} /></span><h3>{experience.company}</h3><p>{experience.context}</p><p className="experience-date">{experience.dates || <><span aria-hidden="true">—</span><span className="sr-only">Employment dates awaiting confirmation</span></>}</p></div>
            <div className="experience-content"><h4>{experience.officialTitle || experience.discipline}</h4><p>{experience.description}</p><ul className="experience-bullets">{experience.bullets.map(b=><li key={b}>{b}</li>)}</ul><ul className="tags">{experience.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><div className="case-accordions">{experience.details.map(detail=><details key={detail.title}><summary>{detail.title}<SmallIcon name="plus"/></summary><p>{detail.text}</p></details>)}</div></div>
          </article>)}</div>
          <p className="quiet-note">The AperionTech dates identify the internship documented in my résumé. The technical work shown reflects my broader experience; details of any later role remain to be confirmed. Enterprise case studies are anonymized.</p>
        </div>
      </section>

      <section id="work" className="section shell work-section" aria-labelledby="work-title" data-reveal>
        <SectionHeading eyebrow="SELECTED WORK" description="A collection of enterprise solutions, software projects, and questions worth investigating."><span id="work-title">Different challenges.<br/><em>The same curiosity.</em></span></SectionHeading>
        <ProjectGallery/>
      </section>

      <section id="research" className="research-section section" aria-labelledby="research-title">
        <div className="shell"><div className="research-top"><p className="eyebrow">RESEARCH & PUBLICATIONS</p><span className="research-date">Status as of {profile.updatedAt}</span></div>
          <div className="research-feature" data-reveal><div className="research-feature-main"><span className="accepted-label"><SmallIcon name="spark"/>{research.status}</span><h2 id="research-title">Can we teach AI<br/>when to <em>be uncertain?</em></h2><p className="research-lead">{research.description}</p><h3>{research.title}</h3><p className="conference">{research.conference}</p><div className="research-methods">{research.methods.map(method=><span key={method}>{method}</span>)}</div><details className="research-details"><summary>Inside the research <SmallIcon name="plus"/></summary><p>{research.evaluation}</p><p>The final evaluation results and an approved public paper link will be added when available. Acceptance is confirmed; presentation, proceedings publication, and IEEE Xplore indexing are not yet confirmed.</p></details>
              {(research.paperUrl || research.repoUrl) && <div className="research-links">
                {research.repoUrl && <ExternalLink href={research.repoUrl} className="button button-light"><SmallIcon name="github"/> View TrustRAG on GitHub</ExternalLink>}
                {research.paperUrl && <ExternalLink href={research.paperUrl} className="button button-light">Read the paper</ExternalLink>}
              </div>}
            </div>
            <div className="research-aside" aria-label="Conceptual research pipeline"><div className="research-symbol" aria-hidden="true">{[0,1,2,3,4,5].map(i=><span key={i} style={{transform:`rotate(${i*30}deg)`}}/>)}</div><p className="eyebrow">FROM ANSWER TO ASSURANCE</p><ol className="research-pipeline"><li><span>Locate</span><p>Identify unsupported spans.</p></li><li><span>Calibrate</span><p>Make confidence meaningful.</p></li><li><span>Decide</span><p>Flag, pass, or abstain.</p></li></ol><p className="research-art-note">A conceptual view of the research approach.</p></div>
          </div>
          <div className="research-secondary" data-reveal><article className="manuscript"><span className="eyebrow">RESEARCH MANUSCRIPT</span><h3>{research.manuscriptTitle}</h3><p>{research.manuscriptDescription}</p><div className="research-tags"><span>Post-quantum cryptography</span><span>Crypto-agility</span><span>HNDL</span></div></article><div className="explorations"><p className="eyebrow">DIRECTIONS I’M EXPLORING</p>{research.explorations.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}<p className="research-art-note">Exploratory concepts and academic directions.</p></div></div>
        </div>
      </section>

      <section id="education" className="section shell" aria-labelledby="education-title" data-reveal>
        <SectionHeading eyebrow="EDUCATION" description="Two complementary degrees. A foundation in Data Science and Computer Science."><span id="education-title">Learning, <em>always.</em></span></SectionHeading>
        <div className="education-grid">{education.map(item => <EducationCard item={item} key={item.shortName} />)}</div>
      </section>

      <section id="skills" className="skills-section section" aria-labelledby="skills-title">
        <div className="shell"><SectionHeading eyebrow="MY TOOLKIT" description="The technologies behind the work, grouped by where I use and explore them."><span id="skills-title">Tools with <em>purpose.</em></span></SectionHeading><div className="skills-grid">{skills.map(skill=><article className="skill-group" key={skill.title} data-reveal><span className="skill-context">{skill.context}</span><h3>{skill.title}</h3><ul>{skill.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div>
      </section>

      <section id="achievements" className="section shell achievements-section" aria-labelledby="achievements-title" data-reveal><SectionHeading eyebrow="MILESTONES"><span id="achievements-title">Small steps.<br/><em>Meaningful progress.</em></span></SectionHeading><div className="milestones">{milestones.map(item=><article key={item.title}><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>

      <section id="interests" className="section shell interests-section" aria-labelledby="interests-title" data-reveal><div className="interests-heading"><p className="eyebrow">BEYOND THE CODE</p><h2 id="interests-title">A little more <em>human.</em></h2><p>There’s always another race, another match, or another idea to get curious about.</p></div><div className="interests-grid">{interests.map(item=><article key={item.title}><SmallIcon name={item.icon}/><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>

      <section id="contact" className="contact-section section" aria-labelledby="contact-title"><div className="shell contact-grid"><div><p className="eyebrow">LET’S CONNECT</p><h2 id="contact-title">Good things start<br/>with <em>a conversation.</em></h2><p>Have an interesting problem, a research idea, or something useful to build? I’d love to connect.</p><ExternalLink href={profile.github} className="button button-light"><SmallIcon name="github"/> Find me on GitHub</ExternalLink>{profile.resume && <a href={profile.resume} className="button button-outline-light" download>Download résumé</a>}</div><div className="contact-details"><div><span>EMAIL</span>{profile.email ? <ContactEmail email={profile.email}/> : <p className="contact-placeholder">To be added</p>}</div><div><span>LINKEDIN</span>{profile.linkedin ? <ExternalLink href={profile.linkedin}>Connect on LinkedIn</ExternalLink> : <p className="contact-placeholder">To be added</p>}</div><div><span>BASED IN</span><p>{profile.location}</p></div><p className="contact-note">For enquiries and collaboration, get in touch by email.</p></div></div></section>
    </main>
    <footer className="site-footer shell"><a className="footer-name" href="#home">Sakindu Nivein<span>.</span></a><p>© {profile.year} {profile.name}</p><div><ExternalLink href={profile.github}>GitHub</ExternalLink><a href="#home">Back to top</a></div></footer>
    <MotionEnhancer/>
  </>;
}
