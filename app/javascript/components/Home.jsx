import React from "react";
import { Link } from "react-router-dom";

import { c as _c } from "react/compiler-runtime";
export default function Home() {
  const $ = _c(1);
  let t0;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t0 = <div>Hello World</div>;
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}