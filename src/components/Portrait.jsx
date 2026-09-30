import { useState } from "react";
import { profile } from "../siteData";

export default function Portrait({ className = "" }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(profile.profileImage) && !failed;

  return (
    <div className={`portrait ${className}`.trim()}>
      <span className="portrait-block" aria-hidden="true" />
      {showPhoto ? (
        <img
          src={profile.profileImage}
          alt="Portrait of Rohan Kumar"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="portrait-fallback" role="img" aria-label="Profile photo placeholder">
          <span>RK</span>
        </div>
      )}
    </div>
  );
}
