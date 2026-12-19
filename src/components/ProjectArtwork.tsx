export function ProjectArtwork({ index, large = false }: { index: string; large?: boolean }) {
  return (
    <div className={`project-artwork artwork-${index} ${large ? "artwork-large" : ""}`} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <span className="art-index">{index} / 03</span>
      <span className="art-caption">research / engineering</span>
    </div>
  );
}
