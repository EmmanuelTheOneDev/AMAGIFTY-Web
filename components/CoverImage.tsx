import Image from "next/image";
import type { ComponentProps } from "react";

type CoverImageProps = Omit<ComponentProps<typeof Image>, "fill" | "width" | "height"> & {
  width: number;
  height: number;
};

/**
 * next/image with intrinsic width/height attributes (so the browser can
 * reserve space) stretched to cover its sized parent.
 */
export function CoverImage({ width, height, style, alt, ...rest }: CoverImageProps) {
  return (
    <Image
      {...rest}
      alt={alt}
      width={width}
      height={height}
      style={{ width: "100%", height: "100%", objectFit: "cover", ...style }}
    />
  );
}
