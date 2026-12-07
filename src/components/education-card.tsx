import Image from 'next/image';
import type { EducationEntry } from '@/content/portfolio';

export function EducationCard({ item }: { item: EducationEntry }) {
  const isSchool = item.kind === 'school';

  return (
    <article className={`education-card${isSchool ? ' education-card--school' : ''}`}>
      <div className="education-top">
        <div className={`education-logo education-logo--${item.logo.style}`}>
          <Image
            src={item.logo.src}
            width={item.logo.width}
            height={item.logo.height}
            alt={`${item.institution} ${isSchool ? 'badge' : 'logo'}`}
          />
        </div>
        {/* Preserve the established badge palette independently of its status text. */}
        <span className="education-status is-complete">
          {item.status}
        </span>
      </div>
      <div className="education-card-content">
        <div className="education-copy">
          <h3>{item.formalTitle || item.degree}</h3>
          <p className="specialization">{item.specialization}</p>
          <div className="education-rule" />
          {!isSchool && <p className="institution-name">{item.institution}</p>}
          <p className="education-description">{item.description}</p>
        </div>
        {item.results && (
          <dl className="education-results" aria-label={`${item.institution} examination results`}>
            {item.results.map(result => (
              <div key={result.qualification}>
                <dt>{result.qualification}</dt>
                <dd className="education-grade">{result.grades}</dd>
                {result.detail && <dd className="education-result-detail">{result.detail}</dd>}
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
