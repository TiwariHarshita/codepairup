import { toast } from "react-hot-toast"; // or any other toast lib

export function useToast() {
  return {
    toast: ({ title, description, variant }) => {
      toast(`${title}\n${description}`, {
        style: {
          background: variant === "destructive" ? "#f87171" : "#4ade80",
          color: "#fff",
        },
      });
    },
  };
}