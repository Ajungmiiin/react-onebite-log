import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useUpdatePassword from "@/hooks/mutations/use-update-password";
import { generateErrorMessage } from "@/lib/error";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const { mutate: updatePassword, isPending: isUpdatePasswordPending } =
    useUpdatePassword({
      onSuccess: () => {
        toast.info("비밀번호 변경되었습니다.", { position: "top-center" });

        navigate("/");
      },
      onError: (error) => {
        toast.error(generateErrorMessage(error), { position: "top-center" });

        if (inputRef.current) {
          inputRef.current.value = "";
        }
      },
    });
  const handleUpdatePassword = () => {
    if (!inputRef.current || inputRef.current.value.trim().length === 0) return;

    const v = inputRef.current.value;
    updatePassword(v);
  };
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold">비밀번호 재설정</h1>
        <p className="text-muted-foreground text-sm">
          재설정 할 비밀번호를 입력해주세요.
        </p>
      </div>

      <div className="space-y-2">
        <Input
          type="password"
          placeholder="example@abc.com"
          ref={inputRef}
          disabled={isUpdatePasswordPending}
        />
        <Button
          className="w-full cursor-pointer"
          onClick={handleUpdatePassword}
          disabled={isUpdatePasswordPending}
        >
          비밀번호 변경
        </Button>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
