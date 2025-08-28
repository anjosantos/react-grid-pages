import React from "react";

import { GridPage } from "@/components";
import { PAGE_KEYS } from "../pageKeys";

type GreenProps = {
  setActiveKey: (key: string) => void;
};

const Green: React.FC<GreenProps> = ({ setActiveKey }) => {
  return (
    <GridPage>
      <section style={{ backgroundColor: "green", width: "100%", height: "100%" }}>
        <button onClick={() => setActiveKey(PAGE_KEYS.RED)}>RED</button>
        <button onClick={() => setActiveKey(PAGE_KEYS.YELLOW)}>YELLOW</button>
        <button onClick={() => setActiveKey(PAGE_KEYS.BLUE)}>BLUE</button>
      </section>
    </GridPage>
  );
};

export default Green;
