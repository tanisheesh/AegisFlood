import { getSiteUrl } from "@/lib/site-config";

const VIDEO = {
  src: "/aegisflood-demo.mp4",
  poster: "/aegisflood-demo.jpg",
  captions: "/aegisflood-demo.vtt",
  title: "AegisFlood in 21 seconds",
  description:
    "A tour of the simulated river basin: a floating log spikes the water level sensor and the Kalman filter holds, a cloudburst floods bridges and the evacuation routes change, and the 4G link fails over to LoRa.",
  uploaded: "2026-11-21",
  duration: "PT21S",
} as const;

export function ProjectVideo() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: VIDEO.title,
    description: VIDEO.description,
    uploadDate: VIDEO.uploaded,
    duration: VIDEO.duration,
    contentUrl: `${siteUrl}${VIDEO.src}`,
    thumbnailUrl: `${siteUrl}${VIDEO.poster}`,
  };

  return (
    <section
      id="video"
      aria-labelledby="video-title"
      className="border-x border-b border-[#222220] bg-[#0e0e0e]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="panel-header">
        <span>DEMO VIDEO // 21 SECONDS</span>
        <span className="text-[#ff4d00]">SIMULATED BASIN</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#222220]">
        <div className="lg:col-span-4 p-5 sm:p-6 space-y-3">
          <h2
            id="video-title"
            className="font-display font-black text-2xl sm:text-3xl uppercase text-[#f2efe9]"
          >
            {VIDEO.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#88857e] leading-relaxed">{VIDEO.description}</p>
          <p className="text-[11px] text-[#88857e] leading-relaxed">
            Music: &ldquo;Happy Beats / Business Moves Vol. 12&rdquo; by Sascha Ende,{" "}
            <a
              href="https://ende.app/en"
              className="underline underline-offset-4 hover:text-[#ff4d00]"
            >
              ende.app
            </a>
            ,{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              className="underline underline-offset-4 hover:text-[#ff4d00]"
            >
              CC BY 4.0
            </a>
            , shortened.
          </p>
        </div>
        <div className="lg:col-span-8 border-t lg:border-t-0 lg:border-l border-[#222220] bg-[#080808]">
          <video
            controls
            playsInline
            preload="none"
            poster={VIDEO.poster}
            aria-label={VIDEO.title}
            className="aspect-video w-full"
          >
            <source src={VIDEO.src} type="video/mp4" />
            <track kind="captions" src={VIDEO.captions} srcLang="en" label="English" />
          </video>
        </div>
      </div>
    </section>
  );
}
