"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

/**
 * QR code for a path on this site. The origin is read in the browser so the
 * code always points at wherever the site is deployed (localhost, preview, live).
 */
export default function QrCode({
  path,
  className = "",
  label,
}: {
  path: string;
  className?: string;
  label: string;
}) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    const url = new URL(path, window.location.origin).toString();
    QRCode.toString(url, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M",
      color: { dark: "#1d1a16", light: "#0000" },
    }).then(setSvg, () => setSvg(null));
  }, [path]);

  return (
    <div
      role="img"
      aria-label={label}
      className={`aspect-square [&>svg]:size-full ${svg ? "" : "animate-pulse bg-line"} ${className}`}
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}
