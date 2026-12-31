import Image from 'next/image'
import { DNB_PROFILE_URL } from '@/lib/site'

// Official D&B Small Business seal, served locally: the live embed mints
// short-lived signed URLs and its popup-based click handler is blocked in
// embedded/sandboxed contexts, so the anchor here links straight to the profile.
export function DnbSeal() {
  return (
    <a
      href={DNB_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex shrink-0 items-center justify-center rounded-xl transition-opacity hover:opacity-85"
    >
      <Image
        src="/images/dnb-seal.svg"
        alt="Dun & Bradstreet Small Business seal — open the Francesc LLC profile"
        width={114}
        height={114}
        loading="lazy"
        className="block h-[114px] w-[114px]"
      />
    </a>
  )
}
