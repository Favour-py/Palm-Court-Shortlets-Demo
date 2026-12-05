import { useState } from "react";
import PlaceholderImg from "./PlaceholderImg";

export default function ApartmentImage({ src, alt, className = "", width = 800, height = 533 }) {
  const [errored, setErrored] = useState(false);

  if (errored) return <PlaceholderImg alt={alt} className={className} />;

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      onError={() => setErrored(true)}
      className={`object-cover ${className}`}
    />
  );
}
