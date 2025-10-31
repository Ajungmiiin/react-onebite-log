import React from "react";
import { Link, Outlet } from "react-router";

import logo from "@/assets/logo.png";
import defaultAvatar from "@/assets/default-avatar.jpg";
import { SunIcon } from "lucide-react";
function GlobalLayout() {
  return (
    <div className="flex min-h-[100vh] flex-col">
      <header className="h-15">
        <div className="mx-auto flex h-full w-full max-w-2xl items-center justify-between border-b px-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="한입 로그의 로고 이미지" className="h-5" />
            <h1 className="text-lg font-bold">한입 로그</h1>
          </Link>

          <div className="flex items-center gap-5">
            <div className="hover:bg-muted cursor-pointer rounded-full">
              <SunIcon />
            </div>
            <Link
              to="/"
              className="flex size-6 items-center justify-center overflow-hidden rounded-full border"
            >
              <img src={defaultAvatar} alt="기본 프로필 이미지" />
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="text-muted-foreground mx-auto w-full max-w-2xl px-4 py-10 text-center">
        @Ajungmiiin
      </footer>
    </div>
  );
}

export default GlobalLayout;
