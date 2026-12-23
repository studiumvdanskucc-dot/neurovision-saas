"use client";
// The example gallery: pick a brand, see the original beside the recreated
// version, and switch on the attention heatmaps where NeuroVision produced them.
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AdNotice } from "./ad-notice";
import { creativeExamples, creativeHeatmaps, type CreativeAsset, type CreativeExampleId } from "./creative-examples";
import { sitePath } from "./site-path";

// Both versions are shown at the same height, whatever the size of the file.
function Picture({ asset, original = false }: { asset: CreativeAsset; original?: boolean }) {
  return <figure>
    <span className="art-ad" style={{ "--ratio": asset.width / asset.height } as CSSProperties}><img src={sitePath(asset.src)} alt={asset.alt} width={asset.width} height={asset.height} />{original && <AdNotice />}</span>
    <figcaption>{original ? "Original" : "Suggested"}</figcaption>
  </figure>;
}

export function CreativeCompare() {
  const [active, setActive] = useState<CreativeExampleId>("adidas");
  const [heatmap, setHeatmap] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = creativeExamples.find(example => example.id === active) ?? creativeExamples[0];
  const heatmaps = creativeHeatmaps[item.id];
  const { original, recreated } = heatmap && heatmaps ? heatmaps : item;

  const choose = (index: number) => { setActive(creativeExamples[index].id); setHeatmap(false); };
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = creativeExamples.length - 1;
    const next = event.key === "ArrowRight" ? (index === last ? 0 : index + 1) : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1) : event.key === "Home" ? 0 : event.key === "End" ? last : null;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return <div className="gallery">
    <div className="gallery-bar">
      <div className="gallery-tabs" role="tablist" aria-label="Choose an example">{creativeExamples.map((example, index) => <button key={example.id} type="button" role="tab" id={`example-${example.id}`} aria-selected={active === example.id} aria-controls="example-panel" tabIndex={active === example.id ? 0 : -1} ref={element => { tabs.current[index] = element; }} onClick={() => choose(index)} onKeyDown={event => onKeyDown(event, index)}>{example.name}</button>)}</div>
      {heatmaps && <button className="switch" type="button" role="switch" aria-checked={heatmap} onClick={() => setHeatmap(on => !on)}><i aria-hidden="true" />Show heatmaps</button>}
    </div>
    <div id="example-panel" role="tabpanel" aria-labelledby={`example-${active}`} tabIndex={0}>
      <div className={active === "adobe" ? "gallery-pair is-small" : "gallery-pair"} key={`${active}-${heatmap}`}>
        <Picture asset={original} original />
        <Picture asset={recreated} />
      </div>
      <p className="gallery-text" aria-live="polite">{heatmap && heatmaps ? "NeuroVision’s attention heatmaps, with the share of attention on each area." : item.summary}</p>
    </div>
  </div>;
}
