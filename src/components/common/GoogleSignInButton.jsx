import { useEffect, useRef } from "react";
import toast from "react-hot-toast";

const DEFAULT_GOOGLE_CLIENT_ID = "920980505667-nt3g4ml8ke8vp0fsckrjikur00bgoefn.apps.googleusercontent.com";

/**
 * GoogleSignInButton
 * Embeds official Google Identity Services (GSI) OAuth button or opens the Google prompt.
 * If REACT_APP_GOOGLE_CLIENT_ID is not configured yet, it informs the developer/user gracefully.
 */
export function GoogleSignInButton({ onCredentialReceived, loading = false, disabled = false }) {
  const containerRef = useRef(null);
  const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) return;

    const initializeGsi = () => {
      if (window.google?.accounts?.id && containerRef.current) {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response?.credential) {
              // Parse user profile from JWT client-side as fallback metadata
              let fallbackData = {};
              try {
                const base64Url = response.credential.split(".")[1];
                const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
                const jsonPayload = decodeURIComponent(
                  atob(base64)
                    .split("")
                    .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                    .join("")
                );
                const claims = JSON.parse(jsonPayload);
                fallbackData = { email: claims.email, name: claims.name };
              } catch (e) {
                console.warn("Could not parse Google ID token claims client-side:", e);
              }

              onCredentialReceived(response.credential, fallbackData);
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        window.google.accounts.id.renderButton(containerRef.current, {
          theme: "outline",
          size: "large",
          type: "standard",
          shape: "pill",
          text: "continue_with",
          width: containerRef.current.offsetWidth || 340,
        });
      }
    };

    if (window.google?.accounts?.id) {
      initializeGsi();
    } else {
      const interval = setInterval(() => {
        if (window.google?.accounts?.id) {
          clearInterval(interval);
          initializeGsi();
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, [clientId, onCredentialReceived]);

  const handleClickFallback = () => {
    if (!clientId) {
      toast.error(
        "Please provide your Google OAuth Client ID in frontend/.env (REACT_APP_GOOGLE_CLIENT_ID)",
        { duration: 5000 }
      );
      return;
    }

    if (window.google?.accounts?.id) {
      window.google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          toast("Google prompt was dismissed or skipped. Check third-party cookie permissions.", { icon: "ℹ️" });
        }
      });
    } else {
      toast.error("Google Identity Services script is still loading. Please try again in a moment.");
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* If Client ID is present, Google Identity SDK renders official button here */}
      <div
        ref={containerRef}
        className={clientId ? "w-full flex justify-center [&>div]:!w-full [&>div>iframe]:!w-full" : "hidden"}
      />

      {/* Fallback button when client-id is pending or rendering custom layout */}
      {(!clientId || loading) && (
        <button
          type="button"
          disabled={disabled || loading}
          onClick={handleClickFallback}
          className="w-full h-12 flex items-center justify-center gap-2 rounded-field border border-ink/15 bg-surface text-ink text-sm font-semibold shadow-neu-sm hover:text-primary active:shadow-neu-in transition-all duration-200 disabled:opacity-60"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>{loading ? "Connecting to Google…" : "Continue with Google"}</span>
        </button>
      )}
    </div>
  );
}

export default GoogleSignInButton;