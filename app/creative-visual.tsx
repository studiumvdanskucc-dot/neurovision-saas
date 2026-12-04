import { sitePath } from "./site-path";
import { AdNotice } from "./ad-notice";
import type { CreativeAsset } from "./creative-examples";
import type { CSSProperties, ReactNode } from "react";

// notice: show the independent-analysis "i" (every creative example is a third-party ad).
export function CreativeVisual({ asset, priority = false, notice = true, children }: { asset: CreativeAsset; priority?: boolean; notice?: boolean; children?: ReactNode }) {
  return <div className="creative-stage"><div className="creative-canvas" style={{ aspectRatio: `${asset.width} / ${asset.height}`, "--asset-ratio": asset.width / asset.height } as CSSProperties}>
    <img src={sitePath(asset.src)} alt={asset.alt} width={asset.width} height={asset.height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
    {children}
    {notice && <AdNotice />}
  </div></div>;
}
