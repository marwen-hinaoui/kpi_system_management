import React, { useEffect } from "react";
import { set_test } from "./store/slices";
import { useAppDispatch, useAppSelector } from "./store/store";

export default function App() {
  const dispatch = useAppDispatch();

  const test = useAppSelector((state) => state.app.testArray);
  useEffect(() => {
    dispatch(set_test([1, 2, 3, 4, 5]));
  }, []);
  return <div>Test:{test}</div>;
}
