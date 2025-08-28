import React from "react";

import { GridPage } from "@/components";
import { PAGE_KEYS } from "../pageKeys";

type RedProps = {
  setActiveKey: (key: string) => void;
};

const Red: React.FC<RedProps> = ({ setActiveKey }) => {
  return (
    <GridPage>
      <section style={{ backgroundColor: "red", width: "100%", height: "100%" }}>
        <button onClick={() => setActiveKey(PAGE_KEYS.GREEN)}>Back</button>
      </section>
    </GridPage>
  );
};

export default Red;
