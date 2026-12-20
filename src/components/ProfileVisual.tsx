import Image from "next/image";
import profileImage from "../../images/profile .jpg";

export function ProfileVisual() {
  return (
    <div className="profile-visual" aria-label="Kaiser Ahmed, AI and machine learning engineer">
      <div className="profile-visual-grid" aria-hidden="true" />
      <div className="profile-orbit profile-orbit-one" aria-hidden="true" />
      <div className="profile-orbit profile-orbit-two" aria-hidden="true" />
      <div className="profile-signal" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <div className="profile-topline">
        <span className="mono">KA / 01</span>
        <span className="availability"><i /> Available </span>
      </div>
      <Image
        src={profileImage}
        alt="Kaiser Ahmed"
        fill
        priority
        sizes="(max-width: 1000px) 100vw, 42vw"
        className="profile-image"
      />
      <div className="profile-caption">
        <div><span className="mono">Kaiser Ahmed</span><strong>AI / ML engineer</strong></div>
        <span className="profile-arrow" aria-hidden="true">↗</span>
      </div>
    </div>
  );
}
