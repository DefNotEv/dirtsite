/**
 * CarPlaceholder – Rally car image from public/images/car.png.
 * Use className to control size and position; parent handles animation.
 * Swap src for a different file or use a <video> for motion.
 */
interface CarPlaceholderProps {
  className?: string;
  /** Optional: use for GSAP/scroll-driven animation target */
  innerRef?: React.RefObject<HTMLDivElement | null>;
}

export default function CarPlaceholder({ className = "", innerRef }: CarPlaceholderProps) {
  return (
    <div
      ref={innerRef}
      className={`relative flex items-center justify-center ${className}`}
      aria-hidden
    >
      <div className="relative w-full max-w-[min(90vw,320px)] md:max-w-[min(90vw,280px)] lg:max-w-[min(90vw,320px)] xl:max-w-[min(90vw,380px)] flex items-center justify-center">
        <img
          src="/images/car.png"
          alt=""
          className="w-full h-auto max-h-[32vh] md:max-h-[28vh] lg:max-h-[30vh] xl:max-h-[35vh] object-contain drop-shadow-2xl mix-blend-screen"
        />
      </div>
    </div>
  );
}
