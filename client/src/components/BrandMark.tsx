/**
 * Official La Niña Bar · Tapas logo — client-supplied wordmark and mark.
 */
export const officialLogo = "/manus-storage/la-nina-logo-oficial_db97adb6.webp";
export const officialLogoPng = "/manus-storage/la-nina-logo-oficial_6b220b63.png";

export function BrandMark({ className = "", alt = "Logotipo oficial de La Niña Bar · Tapas" }: { className?: string; alt?: string }) {
  return <img className={`brand-mark ${className}`.trim()} src={officialLogo} alt={alt} width={812} height={812} />;
}
