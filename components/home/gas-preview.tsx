"use client";

import { useId, useState } from "react";
import styles from "@/app/home.module.css";

export function GasPreview() {
  const id = useId();
  const [volume, setVolume] = useState(60);
  return (
    <div className={styles.gasPreview}>
      <div className={styles.previewLabel}><span>BOYLE’S LAW / A LITTLE PREVIEW</span><span>PV = constant</span></div>
      <div className={styles.chamber}>
        <div className={styles.gasSpace} style={{ width: `${volume}%` }}>
          {Array.from({ length: 18 }, (_, i) => <span key={i} className={styles.particle} style={{ left: `${8 + (i * 29 % 82)}%`, top: `${12 + (i * 37 % 73)}%`, animationDelay: `-${i * .23}s` }} />)}
          <div className={styles.piston} />
        </div>
        <div className={styles.chamberNote}>less room.<br />more pressure.</div>
      </div>
      <div className={styles.gasControls}>
        <label htmlFor={id}>Go ahead, compress the gas. No lab goggles required. <span aria-hidden="true">↔</span></label>
        <input id={id} type="range" aria-valuetext={`${volume}% relative volume, ${(60 / volume).toFixed(2)} times reference pressure`} min="30" max="85" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
        <div><span>Relative volume <strong>{volume}%</strong></span><span>Relative pressure <strong>{(60 / volume).toFixed(2)}×</strong></span></div>
      </div>
      <p className={styles.previewNote}>Conceptual preview · Constant temperature · Reference volume 60%</p>
    </div>
  );
}
