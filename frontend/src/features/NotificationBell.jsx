import { useEffect, useRef, useState, forwardRef } from "react";
import { Dialog, Slide } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  BellIcon,
  BellOffIcon,
  CheckCheckIcon,
  XIcon,
  PackageIcon,
  CheckCircle2Icon,
  XCircleIcon,
  AlertTriangleIcon,
  UserCogIcon,
  Loader2Icon,
} from "lucide-react";

import { useNotificationsStore } from "../stores/notification.store";
import {
  useNotificationsInit,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
} from "../hooks/useNotifications";

import { formatDate } from "../lib/date";
const SlideDownTransition = forwardRef(
  function SlideDownTransition(props, ref) {
    return <Slide direction="down" ref={ref} {...props} />;
  },
);

const TYPE_ICON = {
  COMMANDE_CREEE: PackageIcon,
  COMMANDE_VALIDEE: CheckCircle2Icon,
  COMMANDE_ANNULEE: XCircleIcon,
  STOCK_FAIBLE: AlertTriangleIcon,
  COMPTE_MODIFIE: UserCogIcon,
};

const PRIORITE_STYLE = {
  INFO: { bg: "bg-[var(--color-fog)]", fg: "text-[var(--color-third)]" },
  IMPORTANT: { bg: "bg-amber-50", fg: "text-amber-600" },
  URGENT: {
    bg: "bg-[var(--color-second)]/10",
    fg: "text-[var(--color-second)]",
  },
};

export default function NotificationBell() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const notifications = useNotificationsStore((s) => s.notifications);
  const unreadCount = useNotificationsStore((s) => s.unreadCount);
  const hydrated = useNotificationsStore((s) => s.hydrated);

  useNotificationsInit(); // charge l'historique une fois, hydrate le store
  const { mutate: markAsRead } = useMarkNotificationAsRead();
  const { mutate: markAllAsRead } = useMarkAllNotificationsAsRead();

  // Fermeture au clic extérieur / touche Échap — uniquement pertinent pour
  // le dropdown desktop (le Dialog mobile gère déjà ça nativement).
  useEffect(() => {
    if (isMobile || !open) return;

    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => e.key === "Escape" && setOpen(false);

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, isMobile]);

  const handleItemClick = (notification) => {
    if (!notification.lue) markAsRead(notification.id);
  };

  const content = (
    <NotificationPanel
      notifications={notifications ?? []}
      hydrated={hydrated}
      unreadCount={unreadCount}
      onItemClick={handleItemClick}
      onMarkAllAsRead={markAllAsRead}
      onClose={() => setOpen(false)}
      showCloseButton={isMobile}
    />
  );

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="relative p-2 rounded-full hover:bg-[var(--color-fog)] transition-colors"
      >
        <BellIcon className="h-5 w-5 text-[var(--color-third)]" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-0.5 rounded-full bg-[var(--color-second)] text-white text-[10px] font-bold flex items-center justify-center">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Desktop : dropdown ancré sous la cloche */}
      {!isMobile && open && (
        <div className="absolute right-0 mt-3 w-96 max-w-[92vw] z-50 rounded-2xl border border-[var(--color-line)] bg-white shadow-xl overflow-hidden">
          {content}
        </div>
      )}

      {/* Mobile : plein écran, glisse depuis le haut */}
      {isMobile && (
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullScreen
          TransitionComponent={SlideDownTransition}
        >
          {content}
        </Dialog>
      )}
    </div>
  );
}

function NotificationPanel({
  notifications,
  hydrated,
  unreadCount,
  onItemClick,
  onMarkAllAsRead,
  onClose,
  showCloseButton,
}) {
  return (
    <div className="flex flex-col h-full max-h-[80vh] sm:max-h-[28rem]">
      {/* En-tête */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-line)] flex-shrink-0">
        <h3 className="font-bold text-[var(--color-third)]">Notifications</h3>

        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllAsRead}
              className="flex items-center gap-1 text-xs font-semibold text-[var(--color-second)] hover:text-[var(--color-second-dark)] px-2 py-1 rounded-lg hover:bg-[var(--color-fog)] transition-colors"
            >
              <CheckCheckIcon className="h-3.5 w-3.5" />
              Tout marquer comme lu
            </button>
          )}

          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="p-1.5 rounded-full hover:bg-[var(--color-fog)] transition-colors"
            >
              <XIcon className="h-5 w-5 text-[var(--color-ink-soft)]" />
            </button>
          )}
        </div>
      </div>

      {/* Liste */}
      <div className="flex-1 overflow-y-auto divide-y divide-[var(--color-line)]">
        {!hydrated && (
          <div className="flex flex-col items-center justify-center py-14 text-[var(--color-ink-soft)]">
            <Loader2Icon className="h-6 w-6 animate-spin mb-2" />
            <p className="text-sm">Chargement...</p>
          </div>
        )}

        {hydrated && notifications?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-14 text-[var(--color-ink-soft)]">
            <BellOffIcon className="h-8 w-8 mb-2" strokeWidth={1.5} />
            <p className="text-sm font-medium">
              Aucune notification pour le moment
            </p>
          </div>
        )}

        {notifications?.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onClick={() => onItemClick(notification)}
          />
        ))}
      </div>
    </div>
  );
}

function NotificationItem({ notification, onClick }) {
  const Icon = TYPE_ICON[notification.type] ?? BellIcon;
  const { bg, fg } =
    PRIORITE_STYLE[notification.priorite] ?? PRIORITE_STYLE.INFO;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--color-fog)] ${
        !notification.lue ? "bg-[var(--color-second)]/[0.04]" : ""
      }`}
    >
      <span
        className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center ${bg} ${fg}`}
      >
        <Icon className="h-4.5 w-4.5" />
      </span>

      <span className="flex-1 min-w-0">
        <span className="flex items-center gap-2">
          <span className="text-sm font-bold text-[var(--color-third)] truncate">
            {notification.titre}
          </span>
          {!notification.lue && (
            <span className="flex-shrink-0 h-1.5 w-1.5 rounded-full bg-[var(--color-second)]" />
          )}
        </span>
        <span className="block text-sm text-[var(--color-ink-soft)] line-clamp-2 mt-0.5">
          {notification.message}
        </span>
        <span className="block text-xs text-[var(--color-ink-soft)] mt-1">
          {formatDate(notification.dateCreation)}
        </span>
      </span>
    </button>
  );
}
