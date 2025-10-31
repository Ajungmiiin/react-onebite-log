import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useSignInWithPassword from "@/hooks/mutations/use-sign-in-with-password";
import { useState } from "react";
import { Link } from "react-router";
import GitHubLogo from "@/assets/github-mark.svg";
import KakaoLogo from "@/assets/kakao.svg";
import type { Provider } from "@supabase/supabase-js";
import useSignInWithOAuth from "@/hooks/mutations/use-sign-in-with-oauth";
import { toast } from "sonner";
import { generateErrorMessage } from "@/lib/error";

function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate: signInWithOAuth, isPending: isSignInWithOAuthPending } =
    useSignInWithOAuth({
      onError: (error) => {
        toast.error(generateErrorMessage(error), {
          position: "top-center",
        });

        setPassword("");
      },
    });
  const { mutate: signInWithPassword, isPending: isSignInWithPasswordPending } =
    useSignInWithPassword({
      onError: (error) => {
        toast.error(generateErrorMessage(error), {
          position: "top-center",
        });

        setPassword("");
      },
    });

  const handleSignInWithPassword = () => {
    if (email.trim().length === 0) return;
    if (password.trim().length === 0) return;

    signInWithPassword({ email, password });
  };

  const handleSignInWithOAuth = (provider: Provider) => {
    signInWithOAuth(provider);
  };

  const isPending = isSignInWithOAuthPending || isSignInWithPasswordPending;
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold">로그인</h1>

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

      <div className="space-y-2">
        <Button
          disabled={isPending}
          onClick={handleSignInWithPassword}
          className="w-full cursor-pointer"
        >
          로그인
        </Button>
        <Button
          disabled={isPending}
          onClick={() => handleSignInWithOAuth("github")}
          variant={"outline"}
          className="w-full cursor-pointer"
        >
          <img src={GitHubLogo} alt="깃허브 로고 이미지" className="size-4" />
          <span>GitHub로 로그인</span>
        </Button>
        <Button
          disabled={isPending}
          onClick={() => handleSignInWithOAuth("kakao")}
          className="w-full cursor-pointer bg-[#FEE500]/80 text-black/85 hover:bg-[#FEE500]"
        >
          <img src={KakaoLogo} alt="깃허브 로고 이미지" className="h-4" />
          <span>카카오로 로그인</span>
        </Button>
      </div>

      <div className="text-muted-foreground space-y-1 text-right text-sm">
        <div>
          <span className="mr-1">계정이 없으신가요?</span>
          <Link
            to="/sign-up"
            className="text-accent-foreground hover:text-muted-foreground font-bold transition-colors"
          >
            회원가입
          </Link>
        </div>
        <div>
          <Link
            to="/forget-password"
            className="text-muted-foreground transition-colors hover:underline"
          >
            비밀번호를 잊으셨나요?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
