const POSTS = [
  {
    site: "DEV",
    href: "https://dev.to/tanisheesh/my-flood-filter-ignores-a-false-spike-it-is-also-slow-when-the-water-really-jumps-5hnb",
  },
  {
    site: "LinkedIn",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7544907944853917696",
  },
  { site: "X", href: "https://x.com/tanisheeshh/status/2139144516489867551" },
  { site: "Threads", href: "https://www.threads.com/@tanisheesh/post/Dhq_PjajhuF" },
  {
    site: "Bluesky",
    href: "https://bsky.app/profile/tanisheesh.bsky.social/post/3n63e4bdr5x23",
  },
  { site: "Mastodon", href: "https://mastodon.social/@tanisheesh/117889184617572194" },
] as const;

export function ProjectPosts() {
  return (
    <section
      id="posts"
      aria-labelledby="posts-title"
      className="border-x border-b border-[#222220] bg-[#0e0e0e] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8"
    >
      <h2
        id="posts-title"
        className="font-display font-black text-xl sm:text-2xl uppercase text-[#f2efe9]"
      >
        Posts about this project
      </h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs">
        {POSTS.map(({ site, href }) => (
          <li key={site}>
            <a
              href={href}
              className="text-[#f2efe9] underline underline-offset-4 hover:text-[#ff4d00]"
            >
              Read it on {site}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
