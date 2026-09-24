import { useEffect, useState } from "react";
import { fetchLive, type LiveSource, type LiveState } from "./fetch";

export function useLive<T>(source: LiveSource<T>): LiveState<T> {
  const [state, setState] = useState<LiveState<T>>({ status: "loading" });

  useEffect(() => {
    let active = true;
    fetchLive(source).then((result) => {
      if (active) setState(result);
    });
    return () => {
      active = false;
    };
  }, [source]);

  return state;
}
