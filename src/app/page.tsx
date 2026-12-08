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
        <div className="hero-topline"><span>DATA · SOFTWARE · RESEARCH</span><span className="location"><SmallIcon name="pin"/>{profile.location}</span></div>
        <div className="hero-grid">
          <div className="hero-copy"><p className="eyebrow hello">HELLO, I’M</p><h1 id="hero-title"><span>Sakindu Nivein </span><span>Rathnasiri<span className="name-period">.</span></span></h1><p className="hero-subtitle">{profile.headline}</p><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><a href="#work" className="button button-dark">Explore my work</a><ExternalLink href={profile.github} className="button button-quiet"><SmallIcon name="github"/> View GitHub</ExternalLink></div></div>
          <SystemsArtwork/>
        </div>
        <div className="hero-foot"><p>Data Science graduate.<br/><em>Computer Science student.</em></p><a href="#research" className="research-teaser"><span className="research-seal">ICAC<br/><strong>2026</strong></span><span><span className="eyebrow">RESEARCH UPDATE</span><strong>Our TrustRAG paper was accepted at IEEE ICAC 2026.</strong><span className="teaser-link">About the research</span></span></a></div>
      </section>

      <section id="about" className="section shell about-section" aria-labelledby="about-title" data-reveal>
        <div className="about-intro"><p className="eyebrow">ABOUT ME</p><h2 id="about-title">A bit about<br/>me <em>and my work.</em></h2><div className="about-mark" aria-hidden="true"><span/><span/><span/></div></div>
        <div className="about-copy">{profile.about.map((paragraph, i)=><p key={i}>{paragraph}</p>)}<a className="text-link" href="#education">My education <SmallIcon name="plus"/></a></div>
        <div className="about-principles"><span>Data analysis.</span><span>Software development.</span><span>Research & automation.</span></div>
      </section>

      <section id="experience" className="experience-section section" aria-labelledby="experience-title">
        <div className="shell"><SectionHeading eyebrow="EXPERIENCE" description="My work at MAS Intimates and AperionTech, covering reporting, automation, and Oracle Fusion integrations."><span id="experience-title">The teams<br/><em>I’ve worked with.</em></span></SectionHeading>
          <div className="experience-list">{experiences.map((experience, i)=><article className="experience-entry" key={experience.company} data-reveal>
            <div className="experience-identity"><span className="company-mark"><Image className="company-logo" src={experience.logo.src} width={experience.logo.width} height={experience.logo.height} alt={`${experience.company} logo`} /></span><h3>{experience.company}</h3><p>{experience.context}</p><p className="experience-date">{experience.dates || <><span aria-hidden="true">—</span><span className="sr-only">Employment dates awaiting confirmation</span></>}</p></div>
            <div className="experience-content"><h4>{experience.officialTitle || experience.discipline}</h4><p>{experience.description}</p><ul className="experience-bullets">{experience.bullets.map(b=><li key={b}>{b}</li>)}</ul><ul className="tags">{experience.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><div className="case-accordions">{experience.details.map(detail=><details key={detail.title}><summary>{detail.title}<SmallIcon name="plus"/></summary><p>{detail.text}</p></details>)}</div></div>
          </article>)}</div>
          <p className="quiet-note">The AperionTech dates refer to the internship in my résumé. The technical examples cover my broader Oracle experience. I’ve left out client names and private business details.</p>
        </div>
      </section>

      <section id="work" className="section shell work-section" aria-labelledby="work-title" data-reveal>
        <SectionHeading eyebrow="SELECTED WORK" description="My Oracle Fusion work, software projects, data analysis, and research."><span id="work-title">Software, data<br/><em>and research.</em></span></SectionHeading>
        <ProjectGallery/>
      </section>

      <section id="research" className="research-section section" aria-labelledby="research-title">
        <div className="shell"><div className="research-top"><p className="eyebrow">RESEARCH & PUBLICATIONS</p><span className="research-date">Status as of {profile.updatedAt}</span></div>
          <div className="research-feature" data-reveal><div className="research-feature-main"><span className="accepted-label"><SmallIcon name="spark"/>{research.status}</span><h2 id="research-title">TrustRAG<br/><em>research.</em></h2><p className="research-lead">{research.description}</p><p className="research-lead">{research.focusIntro}</p><h3>{research.title}</h3><p className="conference">{research.conference}</p><p className="conference">Authors: {research.authors.join(', ')}</p><div className="research-methods">{research.methods.map(method=><span key={method}>{method}</span>)}</div>
              <details className="research-details">
                <summary>How it works, my contribution & findings <SmallIcon name="plus"/></summary>
                <h3>The university project and conference paper</h3>
                <p><strong>{research.projectTitle}</strong></p>
                <p>{research.scope}</p>
                <h3>How the system works</h3>
                {research.workflow.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <p>{research.decisions}</p>
                <h3>My research contribution</h3>
                {research.contribution.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <h3>Research findings</h3>
                <p>{research.findingsIntro}</p>
                {research.findings.map(finding => <p key={finding.title}><strong>{finding.title}.</strong> {finding.text}</p>)}
                <h3>Limitations and future work</h3>
                {research.limitations.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <h3>Why it matters</h3>
                <p>{research.significance}</p>
              </details>
              {(research.paperUrl || research.repoUrl) && <div className="research-links">
                {research.repoUrl && <ExternalLink href={research.repoUrl} className="button button-light"><SmallIcon name="github"/> View TrustRAG on GitHub</ExternalLink>}
                {research.paperUrl && <ExternalLink href={research.paperUrl} className="button button-light">Read the paper</ExternalLink>}
              </div>}
            </div>
            <div className="research-aside" aria-label="Conceptual research pipeline"><div className="research-symbol" aria-hidden="true">{[0,1,2,3,4,5].map(i=><span key={i} style={{transform:`rotate(${i*30}deg)`}}/>)}</div><p className="eyebrow">HOW THE METHOD WORKS</p><ol className="research-pipeline"><li><span>Locate</span><p>Identify unsupported spans.</p></li><li><span>Calibrate</span><p>Calibrate confidence scores.</p></li><li><span>Decide</span><p>Flag, pass, or abstain.</p></li></ol><p className="research-art-note">A summary of the research method.</p></div>
          </div>
          <div className="research-secondary" data-reveal><div className="explorations"><p className="eyebrow">OTHER RESEARCH INTERESTS</p>{research.explorations.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}<p className="research-art-note">These are research ideas I’m exploring.</p></div></div>
        </div>
      </section>

      <section id="education" className="section shell" aria-labelledby="education-title" data-reveal>
        <SectionHeading eyebrow="EDUCATION" description="SLIIT Data Science graduate, with Computer Science studies ongoing at Peradeniya."><span id="education-title">My <em>education.</em></span></SectionHeading>
        <div className="education-grid">{education.map(item => <EducationCard item={item} key={item.shortName} />)}</div>
      </section>

      <section id="skills" className="skills-section section" aria-labelledby="skills-title">
        <div className="shell"><SectionHeading eyebrow="TECHNICAL SKILLS" description="What I’ve used at work and university, along with areas I’m still exploring."><span id="skills-title">Languages <em>& tools.</em></span></SectionHeading><div className="skills-grid">{skills.map(skill=><article className="skill-group" key={skill.title} data-reveal><span className="skill-context">{skill.context}</span><h3>{skill.title}</h3><ul>{skill.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div>
      </section>

      <section id="achievements" className="section shell achievements-section" aria-labelledby="achievements-title" data-reveal><SectionHeading eyebrow="ACHIEVEMENTS"><span id="achievements-title">Research and<br/><em>work highlights.</em></span></SectionHeading><div className="milestones">{milestones.map(item=><article key={item.title}><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>

      <section id="interests" className="section shell interests-section" aria-labelledby="interests-title" data-reveal><div className="interests-heading"><p className="eyebrow">PERSONAL INTERESTS</p><h2 id="interests-title">Outside <em>work.</em></h2><p>I follow cricket and Formula 1, enjoy Marvel and gaming, and keep up with PC technology.</p></div><div className="interests-grid">{interests.map(item=><article key={item.title}><SmallIcon name={item.icon}/><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>

      <section id="contact" className="contact-section section" aria-labelledby="contact-title"><div className="shell contact-grid"><div><p className="eyebrow">LET’S CONNECT</p><h2 id="contact-title">Get in touch<br/>by <em>email.</em></h2><p>You can email me about a project, a research idea, or working together.</p><ExternalLink href={profile.github} className="button button-light"><SmallIcon name="github"/> Find me on GitHub</ExternalLink>{profile.resume && <a href={profile.resume} className="button button-outline-light" download>Download résumé</a>}</div><div className="contact-details"><div><span>EMAIL</span>{profile.email ? <ContactEmail email={profile.email}/> : <p className="contact-placeholder">To be added</p>}</div><div><span>LINKEDIN</span>{profile.linkedin ? <ExternalLink href={profile.linkedin}>Connect on LinkedIn</ExternalLink> : <p className="contact-placeholder">To be added</p>}</div><div><span>BASED IN</span><p>{profile.location}</p></div><p className="contact-note">Email me for questions or collaboration.</p></div></div></section>
    </main>
    <footer className="site-footer shell"><a className="footer-name" href="#home">Sakindu Nivein<span>.</span></a><p>© {profile.year} {profile.name}</p><div><ExternalLink href={profile.github}>GitHub</ExternalLink><a href="#home">Back to top</a></div></footer>
    <MotionEnhancer/>
  </>;
}
