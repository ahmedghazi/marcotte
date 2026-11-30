"use client";

import { useState } from "react";
import { ImageProps } from "../types/type";
import Figure from "./Figure";
import clsx from "clsx";
import WheelScroller from "./WheelScroller";

type Props = {
  data: ImageProps[];
};
const Images = ({ data }: Props) => {
  // others are lazy, so only wait for the first (visible) image before revealing
  const [loaded, setLoaded] = useState<boolean>(false);

  return (
    <div className={clsx("images", loaded && "is-loaded")}>
      <WheelScroller>
        <div className='h-screen start'></div>

        {data?.map((item: ImageProps) => (
          <Figure
            key={item.index}
            data={{ ...item, index: item.index }}
            onLoad={item.index === 1 ? () => setLoaded(true) : undefined}
          />
        ))}
      </WheelScroller>
    </div>
  );
};

export default Images;
