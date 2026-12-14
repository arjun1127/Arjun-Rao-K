"use client";

import PixelFlowField from "../components/about/pixelField";

export default function PixelFlowFieldDemo() {
  return (
    <div className="relative h-screen w-full bg-[#030303] supports-[height:100dvh]:h-dvh">
      <PixelFlowField
        className="h-full w-full"
        text="ARJUN RAO"
        compactText="ARJUN"
        shape="square"
        cellSize={7}
        gap={2}
        weight={400}
        colors={["#2d3e8f", "#5470eb", "#ffffff"]}
      />
    </div>
  );
}
