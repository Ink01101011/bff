"use client";
import { PropsWithChildren } from "react";
import QueryProvider from "./QueryProvider";

function Providers({ children }: PropsWithChildren) {
  return <QueryProvider>{children}</QueryProvider>;
}

export default Providers;
