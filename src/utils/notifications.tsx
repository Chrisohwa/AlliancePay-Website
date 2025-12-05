import { toaster } from "@/components/ui/toaster";

type ToastType = "success" | "error" | "warning" | "info";
type ToastColor = "green" | "orange" | "orange" | "blue";

interface NotifyOpts {
  id?: string;
  type: ToastType;
  color: ToastColor;
  title: string;
  description?: string;
  duration?: number | null;
  closable?: boolean;
}

const activeToasts = new Set<string>();

const notify = (opts: NotifyOpts) => {
  const toastId = opts.id ?? opts.type;
  if (activeToasts.has(toastId)) return;

  activeToasts.add(toastId);
  const id = toaster.create({
    id: toastId,
    type: opts.type,
    // @ts-ignore
    color: opts.color,
    title: opts.title,
    description: opts.description,
    duration: opts.duration ?? 3000,
    closable: opts.closable ?? true,
  });

  // Automatically free ID after timeout (approx)
  setTimeout(() => activeToasts.delete(toastId), opts.duration ?? 3000);
};

export const useCustomToast = () => ({
  successToast: (desc = "Operation successful") =>
    notify({
      type: "success",
      title: "Success",
      description: desc,
      color: "green",
    }),
  errorToast: (desc = "Error occurred") =>
    notify({
      type: "warning",
      title: "Error",
      description: desc,
      color: "orange",
    }),
});
