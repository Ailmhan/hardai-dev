type Props = {
  src: string;
  poster?: string;
  caption: string;
  autoPlay?: boolean;
  preload?: "none" | "metadata" | "auto";
};

export function CellVideo({
  src,
  poster = "/pick-cell.jpg",
  caption,
  autoPlay = false,
  preload = "metadata",
}: Props) {
  return (
    <figure className="cell-video">
      <video
        controls
        playsInline
        muted
        loop={autoPlay}
        autoPlay={autoPlay}
        preload={preload}
        poster={poster}
        width={1280}
        height={720}
      >
        <source src={src} type="video/mp4" />
      </video>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function CellVideoPair() {
  return (
    <div className="cell-video-pair">
      <CellVideo
        src="/pick-cell.mp4"
        poster="/pick-cell.jpg"
        autoPlay
        preload="auto"
        caption="RViz pick cycle · JPEG replay · 141 KB · Vercel CDN"
      />
      <CellVideo
        src="/rviz-demo.mp4"
        poster="/pick-cell.jpg"
        preload="metadata"
        caption="RViz demo · same graph · 909 KB · cached at the edge"
      />
    </div>
  );
}
