import "./index.css";
import { Composition } from "remotion";
import { SignalGraph } from "./SignalGraph";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SignalGraph"
        component={SignalGraph}
        durationInFrames={480}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
