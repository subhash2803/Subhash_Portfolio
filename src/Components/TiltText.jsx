import React, { forwardRef } from "react";

const TiltText = forwardRef((props, ref) => {
  return (
    <div id="tiltDiv" ref={ref} className="mt-19">
      <h1 className="text-[6vw] leading-[15vw] text-white uppercase font-[subhash3]">
        I am <span className="text-black">Subhash</span>
      </h1>
      <h1 className="text-[8vw] leading-[1vw] text-white font-bold font-[subhash3] pb-10 tracking-wide">
        DEVELOPER
      </h1>
    </div>
  );
});

export default TiltText;
