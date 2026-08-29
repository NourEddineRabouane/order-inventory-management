import useAuthUser from "@/features/auth/hooks/useAuthUser";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

const MyAvatar = () => {
  const { data: user, isLoading } = useAuthUser();

  if (isLoading) {
    return (
      <div className="w-full flex items-center gap-3 border border-line/50 p-3 rounded-lg">
        <Skeleton className="w-11 h-11 rounded-full" />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-3.5 w-24 rounded" />
          <Skeleton className="h-3 w-16 rounded" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  const initials =
    `${user.prenom?.charAt(0) ?? ""}${user.nom?.charAt(0) ?? ""}`.toUpperCase();

  return (
    <div className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-second/5 transition-colors">
      <Avatar size="lg" className="bg-second/15 ring-1 ring-second/30">
        <AvatarFallback className="text-second font-semibold text-sm">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="flex flex-col min-w-0">
        <span className="text-sm font-semibold text-ink-soft truncate">
          {user.prenom}
        </span>
        <span className="text-xs font-semibold text-ink-soft truncate">
          {user.nom}
        </span>
      </div>
    </div>
  );
};

export default MyAvatar;
