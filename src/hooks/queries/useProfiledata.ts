import { useQuery } from "@tanstack/react-query";

import type { PostgrestError } from "@supabase/supabase-js";

import { QUERY_KEYS } from "@/lib/contants";

import { createProfile, fetchProfile } from "@/api/profile";
import { useSession } from "@/store/useSessionStore";

function useProfileData(userId?: string) {
  const session = useSession();
  const isMine = userId === session?.user.id;

  return useQuery({
    queryKey: QUERY_KEYS.profile.byId(userId!),
    queryFn: async () => {
      try {
        const profile = await fetchProfile(userId!);
        return profile;
      } catch (error) {
        if (isMine && (error as PostgrestError).code === "PGRST116") {
          return await createProfile(userId!);
        }

        throw error;
      }
    },
    enabled: !!userId,
  });
}

export default useProfileData;
