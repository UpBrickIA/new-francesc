import { DNB_DUNS, DNB_PROFILE_URL } from '@/lib/site'

// The seal is served as an iframe by D&B: their page mints a short-lived signed
// image URL on every load, so a static <img> would expire.
const sealSrc = `https://profiles.dunsregistered.com/SBBWeb.aspx?${new URLSearchParams({
  duns: DNB_DUNS,
  ProfileURL: DNB_PROFILE_URL,
}).toString()}`

export function DnbSeal() {
  return (
    <div className="flex w-fit shrink-0 items-center justify-center rounded-2xl border border-border bg-sand p-1.5">
      <iframe
        src={sealSrc}
        title="Dun & Bradstreet Small Business seal — Francesc LLC profile"
        width={114}
        height={114}
        loading="lazy"
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[114px] w-[114px] rounded-xl border-0"
      />
    </div>
  )
}
