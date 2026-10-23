type LogoMarkOgProps = {
  size: number;
  logoSrc: string;
};

export function LogoMarkOg({ size, logoSrc }: LogoMarkOgProps) {
  const radius = Math.round(size * 0.12);

  return (
    <div
      style={{
        display: "flex",
        width: size,
        height: size,
        borderRadius: radius,
        overflow: "hidden",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- next/og ImageResponse requires native img */}
      <img
        src={logoSrc}
        alt=""
        width={size}
        height={size}
        style={{
          display: "flex",
          objectFit: "contain",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
