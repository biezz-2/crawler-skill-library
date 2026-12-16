import React from "react";
import {Composition} from "remotion";
import {Promo} from "./Promo";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Promo"
        component={Promo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          judul: "Promo Kemerdekaan",
          nilai: 1284,
          warna: "#ff5c39",
        }}
      />
    </>
  );
};
