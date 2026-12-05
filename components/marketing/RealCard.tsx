import { Icon } from "@/components/lb/Icon";

/* The card as it is printed: white PVC, CR80, logo and tap glyph at the top, name, role and URL at the bottom.
   Brand constants only, never the app theme, and no amber on the face. */
export function RealCard({ name, role, url, night = false }: { name: string; role?: string; url: string; night?: boolean }) {
  return (
    <div className={`real-card${night ? " real-card--night" : ""}`} aria-hidden="true">
      <div className="real-card-top">
        <img src={`/brand/lamba-horizontal${night ? "-reversed" : ""}.svg`} alt="" width={84} height={15} />
        <Icon name="tap" className="lb-icon real-card-tap" />
      </div>
      <div className="real-card-id">
        <p className="real-card-name"><bdi>{name}</bdi></p>
        {role ? <p className="real-card-role"><bdi>{role}</bdi></p> : null}
        <p className="real-card-url" dir="ltr">{url}</p>
      </div>
    </div>
  );
}
