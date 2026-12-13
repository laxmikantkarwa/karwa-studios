/**
 * Fixed full-page video backdrop. Sits behind all page content; the overlays keep text legible and
 * fade the footage toward the page background. Falls back to the poster frame when motion is reduced.
 */
export default function VideoBackdrop({ src, poster }: { src: string; poster: string }) {
  return (
    <div
      aria-hidden="true"
      className="video-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden bg-surface-base bg-cover bg-[position:60%_center]"
      style={{ backgroundImage: `url(${poster})` }}
    >
      <video
        autoPlay
        className="absolute inset-0 h-full w-full origin-top-left scale-[1.08] object-cover object-[60%_center] opacity-30"
        disablePictureInPicture
        loop
        muted
        playsInline
        poster={poster}
        preload="auto"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-surface-base/70 via-surface-base/35 to-surface-base/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(0_0_0/0.55)_100%)]" />
    </div>
  );
}
