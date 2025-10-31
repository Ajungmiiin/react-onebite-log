import { useRef } from "react";

import { generateErrorMessage } from "@/lib/error";

import useReqeustPasswordResetEmail from "@/hooks/mutations/use-request-password-reset-email";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

function ForgetPasswordPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { mutate: sendReqeustPasswordResetEmail, isPending } =
    useReqeustPasswordResetEmail({
      onSuccess: () => {
        toast.info("인증메일이 발송되었습니다", {
          position: "top-center",
        });
        if (inputRef.current) {
          inputRef.current.value = "";
        }
      },
      onError: (error) => {
        toast.error(generateErrorMessage(error), {
          position: "top-center",
        });
      },
    });
  const handleSubmitEmail = () => {
    if (!inputRef.current || inputRef.current.value.trim().length === 0) return;
    const v = inputRef.current.value;

    sendReqeustPasswordResetEmail(v);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold">비밀번호를 잊으셨나요?</h1>
        <p className="text-muted-foreground text-sm">
          비밀번호 재설정에 필요한 인증 링크를 받을 이메일을 입력해주세요.
        </p>
      </div>

      <div className="space-y-2">
        <Input
          placeholder="example@abc.com"
          ref={inputRef}
          disabled={isPending}
        />
        <Button
          className="w-full cursor-pointer"
          onClick={handleSubmitEmail}
          disabled={isPending}
        >
          인증 메일 요청하기
        </Button>
      </div>
    </div>
  );
}

export default ForgetPasswordPage;
