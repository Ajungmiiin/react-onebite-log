import GlobalLoader from "@/components/global-loader";
import useProfileData from "@/hooks/queries/useProfiledata";
import supabase from "@/lib/supabase";
import {
  useIsSessionLoaded,
  useSession,
  useSetSession,
} from "@/store/useSessionStore";
import { useEffect } from "react";

function SessionProvider({ children }: { children: React.ReactNode }) {
  const setSession = useSetSession();
  const session = useSession();
  const isLoaded = useIsSessionLoaded();
  const { data: profile, isLoading: isGetProfileLoading } = useProfileData(
    session?.user.id,
  );

  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
    });
  }, []);

  if (!isLoaded) return <GlobalLoader />;
  if (isGetProfileLoading) return <GlobalLoader />;

  return children;
}

export default SessionProvider;
