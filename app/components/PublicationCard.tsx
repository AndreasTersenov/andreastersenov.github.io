export type Pub = {
  title: string;
  authors: string;
  venue: string;
  year?: number;
  tags?: string[];
  /** arXiv identifier, e.g. "2501.06961" */
  arxiv?: string;
  doi?: string;
  /** URL of the accompanying code */
  code?: string;
};

export default function PublicationCard({ pub }: { pub: Pub }) {
  return (
    <article className="pub" data-reveal>
      <div>
        <h3 className="title">{pub.title}</h3>
        <p className="authors">{pub.authors}</p>
        <p className="meta">
          <em>{pub.venue}</em>
          {pub.year ? ` (${pub.year})` : ""}
          {pub.tags && <span className="tags">{pub.tags.join(", ")}</span>}
        </p>
      </div>
      <div className="actions">
        {pub.arxiv && (
          <a className="pub-link" href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noreferrer">
            arXiv
          </a>
        )}
        {pub.doi && (
          <a className="pub-link" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer">
            Journal
          </a>
        )}
        {pub.arxiv && (
          <a className="pub-link" href={`https://arxiv.org/bibtex/${pub.arxiv}`} target="_blank" rel="noreferrer">
            BibTeX
          </a>
        )}
        {pub.code && (
          <a className="pub-link" href={pub.code} target="_blank" rel="noreferrer">
            Code
          </a>
        )}
      </div>
    </article>
  );
}
