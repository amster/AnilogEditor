// Copyright (c) 2018-2026 by Sequence Mediaworks
// Licensed under GPLv3

import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import State from "./State";

ReactDOM.render(<App state={State.state} />, document.getElementById("root"));
