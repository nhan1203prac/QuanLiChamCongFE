import { useCallback } from "react";

export function useMaskEmail() {
  const maskEmail = useCallback((email: string): string => {
    if (typeof email !== "string" || !email.includes("@")) {
      return "";
    }

    const [name, domain] = email.split("@");

    const MASK = "********";

    const start = name.slice(0, 2);
    const end = name.slice(-2);

    return `${start}${MASK}${end}@${domain}`;
  }, []);

  return { maskEmail };
}
