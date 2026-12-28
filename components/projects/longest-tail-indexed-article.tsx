import { Google } from "@ridemountainpig/svgl-react";

export const probateTitle = "California Probate Timeline: What to Expect";
export const probateQuery = "how long does probate take in California";

export function IndexedArticle() {
  return (
    <div className="indexed-article">
      <div className="indexed-scene indexed-scene-writing">
        <div className="indexed-paper-stack">
          <div className="indexed-paper">
            <span className="indexed-writing">✦ AI writing</span>
            <p className="indexed-paper-title">{probateTitle}</p>
            <div className="indexed-paper-lines"><span /><span /><span /></div>
          </div>
        </div>
      </div>
      <div className="indexed-scene indexed-scene-publishing">
        <div className="indexed-publish">
          <p className="indexed-paper-title">{probateTitle}</p>
          <div className="indexed-progress"><span /></div>
          <div className="indexed-publish-state">
            <span>↑ Publishing</span>
            <span>✓ Published</span>
          </div>
        </div>
      </div>
      <div className="indexed-scene indexed-scene-searching">
        <div className="indexed-search">
          <Google className="size-4 shrink-0" />
          <span className="indexed-search-typing">{probateQuery}</span>
        </div>
        <div className="indexed-result">
          <span className="indexed-badge">✓ Indexed by Google</span>
          <p className="indexed-result-title">{probateTitle}</p>
          <div className="indexed-paper-lines"><span /><span /></div>
        </div>
      </div>
    </div>
  );
}
