import logoAsset from "@/assets/geonexus360-logo.png.asset.json";

export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="GeoNexus360"
      width={80}
      height={80}
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}