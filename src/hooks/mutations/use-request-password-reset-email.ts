import { reqeustPasswordResetEmail } from "@/api/auth";
import type { UseMutationCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";

function useReqeustPasswordResetEmail(callbacks?: UseMutationCallback) {
  return useMutation({
    mutationFn: reqeustPasswordResetEmail,
    onSuccess: () => {
      callbacks?.onSuccess?.();
    },
    onError: (error) => {
      callbacks?.onError?.(error);
    },
  });
}

export default useReqeustPasswordResetEmail;
