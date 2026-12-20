import Image from "next/image";

type Props = {
  size?: "sm" | "md";
  tone?: "light" | "dark";
};

export function LogoPair({ size = "md", tone = "light" }: Props) {
  const h = size === "sm" ? 40 : 52;
  const pill =
    tone === "dark"
      ? "bg-white rounded-xl p-1.5 shadow-sm"
      : "bg-white rounded-xl p-1.5 border border-trait";
  return (
    <div className="flex items-center gap-2" aria-label="Logos ENSBBA et BSFE ENSBBA">
      <span className={pill}>
        <Image
          src="/logos/ensbba_logo.png"
          alt="Logo ENSBBA"
          width={h}
          height={h}
          className="h-10 w-10 md:h-[52px] md:w-[52px] object-contain"
          priority={size === "md"}
        />
      </span>
      <span className={pill}>
        <Image
          src="/logos/bsfe_ensbba.png"
          alt="Logo BSFE ENSBBA"
          width={h}
          height={h}
          className="h-10 w-10 md:h-[52px] md:w-[52px] object-contain"
          priority={size === "md"}
        />
      </span>
    </div>
  );
}
