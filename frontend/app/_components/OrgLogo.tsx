type Props = {
  initial?: string;
  accent: string;
  textColor?: string;
};

/**
 * Organization badge — a letter tile in the section accent. (This used to pull
 * logos from Clearbit's logo API, which has been shut down.)
 */
export function OrgLogo({ initial, accent, textColor = "white" }: Props) {
  return (
    <span
      className="inline-flex items-center justify-center w-10 h-10 rounded-md border-2 border-pkmn-box-border text-[14px] font-bold shrink-0"
      style={{ background: accent, color: textColor }}
    >
      {initial ?? "?"}
    </span>
  );
}
