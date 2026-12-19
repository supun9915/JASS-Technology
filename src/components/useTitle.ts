import { useEffect } from "react";

export function useTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Jass Technology` : "Jass Technology | RFID Readers, Tags, Printers & Solutions";
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
    window.scrollTo({ top: 0 });
  }, [title, description]);
}
