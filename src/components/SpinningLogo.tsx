import Image from "next/image";

/**
 * The AC North logo turning slowly on its vertical axis. One image on its own layer,
 * so the graphics card turns it without redrawing the page. It used to be 14 stacked,
 * filtered copies, which made scrolling lag.
 */
export default function SpinningLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      {/* Light behind the mark: a soft-edged gradient rather than a blur filter */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgb(71_177_251/0.55),rgb(1_107_226/0.25)_45%,transparent)]"
      />
      <div className="absolute inset-0 [perspective:1400px]">
        <Image
          src="/ac-north-logo-blue.png"
          alt="AC North logo"
          fill
          sizes="26rem"
          draggable={false}
          className="animate-spin-y select-none object-contain will-change-transform"
        />
      </div>
    </div>
  );
}
