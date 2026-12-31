import Image from 'next/image'
import { cn } from '@/lib/utils'

export function BrandLockup({ priority = false, className }: { priority?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Image
        src="/images/francesc-mark.png"
        alt=""
        aria-hidden
        width={188}
        height={200}
        priority={priority}
        className="h-8 w-auto"
      />
      <Image
        src="/images/francesc-wordmark.png"
        alt=""
        aria-hidden
        width={716}
        height={112}
        priority={priority}
        className="h-[1.15rem] w-auto sm:h-[1.35rem]"
      />
    </span>
  )
}
