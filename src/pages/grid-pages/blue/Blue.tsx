import React from "react";

import { GridPage } from "@/components";
import { PAGE_KEYS } from "../pageKeys";

type BlueProps = {
  setActiveKey: (key: string) => void;
};

const Blue: React.FC<BlueProps> = ({ setActiveKey }) => {
  return (
    <GridPage>
      <section style={{ backgroundColor: "Blue", width: "100%", height: "100%" }}>
        <button onClick={() => setActiveKey(PAGE_KEYS.GREEN)}>Back</button>
      </section>
    </GridPage>
  );
};

export default Blue;
