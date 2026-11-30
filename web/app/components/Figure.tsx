import clsx from "clsx";
import Image from "next/image";
import { ImageProps } from "../types/type";
import { useInView } from "../hooks/useInView";
import { useEffect, useState } from "react";
import { subscribe, unsubscribe } from "pubsub-js";

type Props = {
  data: ImageProps;
  onLoad?: () => void;
};
const Figure = ({ data, onLoad }: Props) => {
  const { index, src, width, height, align, overlay, offsetX } = data;
  const { ref, isInView } = useInView();
  const [displayOverlay, setDisplayOverlay] = useState<boolean>(false);

  useEffect(() => {
    const token = subscribe("flower:active", (e, active) => {
      setDisplayOverlay(active && isInView);
    });
    return () => {
      unsubscribe(token);
    };
  }, [isInView]);
  // first image is the LCP: load it right away, let the browser lazy-load the rest
  const loading = index === 1 ? "eager" : "lazy";
  return (
    <figure
      ref={ref}
      className='image snap'
      data-idx={index}
      id={`image-${index}`}>
      <Image
        className={clsx(
          "visual",
          width > height ? "is-landscape" : "is-portrait",
          align && `align-${align}`,
        )}
        src={src}
        alt=''
        width={width}
        height={height}
        loading={loading}
        fetchPriority={index === 1 ? "high" : "auto"}
        onLoad={onLoad}
        style={{
          transform: offsetX ? `translateX(${offsetX}%)` : "none",
        }}
      />
      {/* {overlay && <div>{overlay.x}</div>} */}
      {overlay && (
        <Image
          className={clsx("img-overlay")}
          src={overlay.src}
          alt=''
          width={overlay.width}
          height={overlay.height}
          loading={loading}
          style={{
            width: `${overlay.w}%`,
            height: "auto",
            left: `${overlay.x}%`,
            top: `${overlay.y}%`,
            mixBlendMode: overlay.blend || "normal",
            // transition: "opacity 0.5s ease-in-out",
            // transitionDelay: "0.5s",
            opacity: displayOverlay ? 1 : 0,
          }}
        />
      )}
    </figure>
  );
};

export default Figure;
