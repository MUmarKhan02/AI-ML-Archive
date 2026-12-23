// Brand mark: public/logo.png is a transparent cutout of the artwork, so it sits directly on the page with no tile or border.
export default function Logo({ size = 48, className = '' }) {
  return <img src={`${import.meta.env.BASE_URL}logo.png`} width={size} height={size} alt="" aria-hidden="true" draggable="false"
    className={`shrink-0 select-none ${className}`} />
}