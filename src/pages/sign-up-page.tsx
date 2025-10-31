import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useSignUp from "@/hooks/mutations/use-sign-up";
import { generateErrorMessage } from "@/lib/error";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

function SignUpPage() {
  const { mutate: signUp, isPending } = useSignUp({
    onError: (error) => {
      toast.error(generateErrorMessage(error), {
        position: "top-center",
      });
    },
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = () => {
    if (email.trim().length === 0) return;
    if (password.trim().length === 0) return;

    signUp({
      email,
      password,
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold">회원가입</h1>

      <div className="flex flex-col gap-2">
        <label>
          <span className="mb-2 text-sm font-bold">이메일</span>
          <Input
            disabled={isPending}
            type="email"
            placeholder="abc@abc.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          <span className="mb-2 text-sm font-bold">비밀번호</span>
          <Input
            disabled={isPending}
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>

      <div>
        <Button
          disabled={isPending}
          onClick={handleSignUp}
          className="w-full cursor-pointer"
        >
          회원가입
        </Button>
      </div>

      <div className="text-muted-foreground text-right text-sm">
        <span>
          이미 계정이 있으신가요?{" "}
          <Link
            to="/sign-in"
            className="text-accent-foreground hover:text-muted-foreground font-bold transition-colors"
          >
            로그인하기
          </Link>
        </span>
      </div>
    </div>
  );
}

export default SignUpPage;
