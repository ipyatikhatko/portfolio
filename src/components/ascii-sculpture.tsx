"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { asciiStack, staticAsciiStack } from "@/lib/ascii-stack";
import { transitionView } from "@/lib/view-transition";

const layers = [
  { name: "Interface", description: "The part people feel.", code: "01" },
  { name: "System", description: "The thinking underneath.", code: "02" },
  { name: "Delivery", description: "The idea, out in the world.", code: "03" },
];
const fallback = staticAsciiStack();

export default function AsciiSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef(1);
  const drawRef = useRef<() => void>();
  const [layer, setLayer] = useState(1);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const playbackRef = useRef<() => void>();
  useLayoutEffect(() => { layerRef.current = layer; drawRef.current?.(); }, [layer]);
  useEffect(() => { pausedRef.current = paused; playbackRef.current?.(); }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current, root = rootRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true, frame = 0, previous = 0, angle = 0.55;
    const draw = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const columns = width < 420 ? 60 : 88, rows = 38;
      const { cells, colors } = asciiStack(columns, rows, angle, layerRef.current);
      const font = getComputedStyle(canvas).fontFamily;
      const step = Math.min(width / columns, height / (rows * 1.7));
      const x = (width - columns * step) / 2, y = (height - rows * step * 1.7) / 2;
      context.font = `500 ${step * 1.5}px ${font}`;
      context.textBaseline = "top";
      for (let i = 0; i < cells.length; i++) {
        if (cells[i] === " ") continue;
        context.fillStyle = colors[i] ? "#b9a2ff" : "#a7a7b1";
        context.fillText(cells[i], x + (i % columns) * step, y + Math.floor(i / columns) * step * 1.7);
      }
      root.dataset.rendered = "true";
    };
    drawRef.current = draw;
    const tick = (time: number) => {
      if (time - previous > 70) {
        if (visible && !document.hidden && !pausedRef.current && !reduced.matches) {
          angle += Math.min(time - previous, 100) * 0.00012;
          draw();
        }
        previous = time;
      }
      if (visible && !document.hidden && !pausedRef.current && !reduced.matches) frame = requestAnimationFrame(tick);
    };
    const syncPlayback = () => {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !document.hidden && !pausedRef.current && !reduced.matches) frame = requestAnimationFrame(tick);
    };
    playbackRef.current = syncPlayback;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncPlayback(); });
    const resize = new ResizeObserver(draw);
    observer.observe(root); resize.observe(canvas);
    reduced.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    let disposed = false;
    void document.fonts.ready.then(() => { if (!disposed) draw(); });
    syncPlayback();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect();
      reduced.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      drawRef.current = undefined;
      playbackRef.current = undefined;
    };
  }, []);

  return (
    <div className="ascii-study" ref={rootRef}>
      <div className="study-topline"><span>Form follows function.</span><span>ASCII / 3D</span></div>
      <div className="ascii-object" role="img" aria-label="An exploded three-layer structure representing interface, system and delivery.">
        <pre className="ascii-fallback" aria-hidden="true">{fallback}</pre>
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
      <div className="study-description" aria-live="polite">
        <span>{layers[layer].code} / {layers[layer].name}</span>
        <p>{layers[layer].description}</p>
        <ArrowUpRight size={16} aria-hidden="true" />
      </div>
      <div className="study-controls">
        <div role="group" aria-label="Explore the layers">
          {layers.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={layer === index}
              onClick={() => { transitionView(() => flushSync(() => setLayer(index)), "art"); }}>
              {item.name}
            </button>
          ))}
        </div>
        <button className="study-pause" type="button" aria-label={paused ? "Play artwork" : "Pause artwork"}
          aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </div>
  );
}
