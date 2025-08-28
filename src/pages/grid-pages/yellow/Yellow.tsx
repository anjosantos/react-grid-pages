import React from "react";

import { GridPage } from "@/components";
import { PAGE_KEYS } from "../pageKeys";

type YellowProps = {
  setActiveKey: (key: string) => void;
};

const Yellow: React.FC<YellowProps> = ({ setActiveKey }) => {
  return (
    <GridPage>
      <section style={{ backgroundColor: "yellow", width: "100%", height: "100%" }}>
        <button onClick={() => setActiveKey(PAGE_KEYS.GREEN)}>Back</button>
      </section>
    </GridPage>
  );
};

export default Yellow;
