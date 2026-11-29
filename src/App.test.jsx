// Copyright (c) 2018-2026 by Sequence Mediaworks
// Licensed under GPLv3

import React from "react";
import ReactDOM from "react-dom";
import { it } from "vitest";
import App from "./App";

it("renders without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
