/** Tempat kosong untuk cangkir. CupStage membaca posisi dan ukurannya. */
export function CupDock({
  className = "",
  tilt = 0,
}: {
  className?: string;
  tilt?: number;
}) {
  return (
    <div
      data-cup-dock
      data-cup-tilt={tilt}
      aria-hidden="true"
      className={`aspect-square shrink-0 ${className}`}
    />
  );
}
