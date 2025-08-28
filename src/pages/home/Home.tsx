import React, { useState } from "react";

import { GridPages } from "@/components";
import {
  PAGE_KEYS,
  YellowPage,
  GreenPage,
  BluePage,
  RedPage
} from "@/pages/grid-pages";

const Home: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>(PAGE_KEYS.GREEN);

  const pages = [
    {
      key: PAGE_KEYS.GREEN,
      rowIndex: 2,
      columnIndex: 2,
      content: <GreenPage setActiveKey={setActiveKey} />,
    },
    {
      key: PAGE_KEYS.BLUE,
      rowIndex: 3,
      columnIndex: 0,
      content: <BluePage setActiveKey={setActiveKey} />,
    },
    {
      key: PAGE_KEYS.YELLOW,
      rowIndex: 5,
      columnIndex: 5,
      content: <YellowPage setActiveKey={setActiveKey} />,
    },
    {
      key: PAGE_KEYS.RED,
      rowIndex: 0,
      columnIndex: 4,
      content: <RedPage setActiveKey={setActiveKey} />,
    },
  ];

  return (
    <>
      <GridPages rows={5} columns={5} gridPages={pages} activeKey={activeKey} />
    </>
  );
};

export default Home;
