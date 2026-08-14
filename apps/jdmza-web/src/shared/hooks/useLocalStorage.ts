import { useState } from "react";

interface UseLocalStorageProps<T> {
  key: string;
  initialValue: T;
}

export default function useLocalStorage<T>({
  key,
  initialValue,
}: UseLocalStorageProps<T>) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue ? JSON.parse(storedValue) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = (newValue: T) => {
    setValue(newValue);

    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.error("Erro ao guardar no localStorage:", error);
    }
  };

  return [value, updateValue] as const;
}