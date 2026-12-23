import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { saveToken } from "../lib/auth";
import { publicPost } from "../lib/api";
import { motion } from "framer-motion";

// Deduplicate one-time code exchanges across React StrictMode double-mounts
// without aborting the in-flight request (which would strand the user on this page).
const pendingExchanges = new Map();

function exchangeCodeOnce(code) {
  if (!pendingExchanges.has(code)) {
    const promise = publicPost("/auth/exchange", { code }).finally(() => {
      pendingExchanges.delete(code);
    });
    pendingExchanges.set(code, promise);
  }
  return pendingExchanges.get(code);
}

export default function AuthCallback() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => {
    const oauthError = params.get("error");
    if (oauthError) {
      navigate(`/?error=${encodeURIComponent(oauthError)}`, { replace: true });
      return;
    }

    const code = params.get("code");
    if (!code) {
      navigate("/", { replace: true });
      return;
    }

    let cancelled = false;
    exchangeCodeOnce(code)
      .then((data) => {
        if (cancelled) return;
        if (data?.token) {
          saveToken(data.token);
          navigate("/dashboard", { replace: true });
        } else {
          navigate("/?error=oauth_failed", { replace: true });
        }
      })
      .catch(() => {
        if (!cancelled) {
          navigate("/?error=oauth_failed", { replace: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [params, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-4xl font-black gradient-text"
      >
        CPSync
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground text-sm"
      >
        Completing sign‑in…
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="mt-2 w-6 h-6 border-2 border-primary border-t-transparent rounded-full"
      />
    </div>
  );
}
