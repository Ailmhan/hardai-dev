import { CellVideo } from "@/components/CellVideo";

export function HomeStage() {
  return (
    <div className="home-stage">
      <CellVideo
        src="/pick-cell.mp4"
        poster="/pick-cell.jpg"
        autoPlay
        preload="auto"
        caption="RViz · JPEG replay · not a commissioned arm · 141 KB on Vercel CDN"
      />
    </div>
  );
}
