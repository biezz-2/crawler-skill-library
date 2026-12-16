import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type PromoProps = {
  judul: string;
  nilai: number;
  warna: string;
};

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum"];
const RATIO = [0.42, 0.58, 0.5, 0.78, 1];
const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const Judul: React.FC<PromoProps> = ({judul, warna}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const masuk = spring({frame, fps}); // damping 10, mass 1, stiffness 100
  const opacity = interpolate(frame, [0, 15], [0, 1], clamp);
  const kicker = interpolate(frame, [5, 20], [0, 1], clamp);
  const sub = interpolate(frame, [12, 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{padding: "110px 120px", fontFamily: "Inter, system-ui, sans-serif"}}>
      <div style={{color: warna, opacity: kicker, fontSize: 30, fontWeight: 700, letterSpacing: 6}}>
        LAPORAN PEKAN INI
      </div>
      <div
        style={{
          opacity,
          transform: `translateY(${(1 - masuk) * 70}px)`,
          marginTop: 28,
          maxWidth: 1050,
          fontSize: 118,
          lineHeight: 1.02,
          fontWeight: 800,
          letterSpacing: -2,
          color: "#111111",
        }}
      >
        {judul}
      </div>
      <div style={{opacity: sub, marginTop: 34, maxWidth: 760, fontSize: 37, lineHeight: 1.45, color: "#5b5b60"}}>
        Satu template React, banyak varian — ganti props, timing tidak berubah.
      </div>
    </AbsoluteFill>
  );
};

const Grafik: React.FC<PromoProps> = ({nilai, warna}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const angka = interpolate(frame, [0, 55], [0, nilai], {
    ...clamp,
    easing: Easing.bezier(0.42, 0, 1, 1),
  });
  const angkaOpacity = interpolate(frame, [0, 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{padding: "110px 120px", fontFamily: "Inter, system-ui, sans-serif"}}>
      <div style={{position: "absolute", top: 104, right: 120, textAlign: "right", opacity: angkaOpacity}}>
        <div style={{fontSize: 118, lineHeight: 1, fontWeight: 800, color: "#111111", fontVariantNumeric: "tabular-nums"}}>
          {Math.round(angka).toLocaleString("id-ID")}
        </div>
        <div style={{marginTop: 14, fontSize: 26, fontWeight: 700, letterSpacing: 5, color: "#8a8a90"}}>
          UNIT TERJUAL
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          bottom: 150,
          height: 340,
          display: "flex",
          alignItems: "flex-end",
          gap: 44,
        }}
      >
        {RATIO.map((r, i) => {
          const s = spring({frame, fps, delay: i * 6, config: {damping: 14}});
          return (
            <div key={DAYS[i]} style={{flex: 1, position: "relative"}}>
              <div
                style={{
                  position: "absolute",
                  top: -52,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#111111",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {frame > i * 6 + 18 ? Math.round(nilai * r).toLocaleString("id-ID") : ""}
              </div>
              <div
                style={{
                  height: Math.max(0, s) * r * 340,
                  backgroundColor: warna,
                  borderRadius: "14px 14px 0 0",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: -52,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  fontSize: 28,
                  color: "#8a8a90",
                }}
              >
                {DAYS[i]}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Penutup: React.FC<PromoProps> = ({judul}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = interpolate(frame, [0, 18], [0, 1], clamp);
  const masuk = spring({frame, fps});
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#111111",
        opacity,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: "0 160px",
      }}
    >
      <div style={{transform: `translateY(${(1 - masuk) * 46}px)`}}>
        <div style={{fontSize: 104, lineHeight: 1.05, fontWeight: 800, letterSpacing: -2, color: "#ffffff"}}>
          {judul}
        </div>
        <div style={{marginTop: 30, fontSize: 38, color: "#b9b9bf"}}>
          Dirender frame demi frame, bukan direkam.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Promo: React.FC<PromoProps> = (props) => {
  return (
    <AbsoluteFill style={{backgroundColor: "#f7f7f8"}}>
      <Sequence from={0} name="Judul">
        <Judul {...props} />
      </Sequence>
      <Sequence from={30} name="Grafik">
        <Grafik {...props} />
      </Sequence>
      <Sequence from={105} durationInFrames={45} name="Penutup">
        <Penutup {...props} />
      </Sequence>
    </AbsoluteFill>
  );
};
