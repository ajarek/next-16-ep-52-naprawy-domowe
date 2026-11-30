import Image from "next/image"

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src='/images/logo.webp'
      alt='Logo'
      width={60}
      height={60}
      className={"object-cover rounded-[20%] " + className}
    />
  )
}
