import { Navigate, Route, Routes } from "react-router";
import SignInPage from "./pages/sign-in-page";
import SignUpPage from "./pages/sign-up-page";
import ForgetPasswordPage from "./pages/forget-password-page";
import ResetPasswordPage from "./pages/reset-passowrd-page";
import IndexPage from "./pages/index-page";
import PostDetailPage from "./pages/post-detail-page";
import ProfileDetailPage from "./pages/profile-detail-page";
import GlobalLayout from "./components/ui/layout/global-layout";
import GuestOnlyLayout from "./components/ui/layout/guest-only-layout";
import MemberOnlyLayout from "./components/ui/layout/member-only-layout";

export const RootRoute = () => {
  return (
    <Routes>
      <Route element={<GlobalLayout />}>
        {/* auth */}
        <Route element={<GuestOnlyLayout />}>
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/forget-password" element={<ForgetPasswordPage />} />
        </Route>

        {/* main */}
        <Route element={<MemberOnlyLayout />}>
          <Route path="/" element={<IndexPage />} />
          <Route path="/post/:postId" element={<PostDetailPage />} />
          <Route path="/profile/:userId" element={<ProfileDetailPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
        {/* route guard */}
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
};
