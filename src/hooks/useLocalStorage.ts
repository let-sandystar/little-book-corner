"use client";

import { useEffect, useState } from "react";

const useLocalStorage = <T>(
  key: string,
  defaultValue: T,
): [T, (newValue: T) => void] => {
  const [storedValue, setStoredValue] = useState<T>(defaultValue);

  useEffect(() => {
    const value = localStorage.getItem(key);
    if (value !== null) {
      setStoredValue(JSON.parse(value));
    }
  }, [key]);

  const setValue = (newValue: T) => {
    setStoredValue(newValue);

    window.localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [storedValue, setValue];
};

export default useLocalStorage;
