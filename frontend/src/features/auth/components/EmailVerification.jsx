import { useState, useEffect } from "react";
import { api } from "../../../lib/api";

const EmailVerification = ({ email, onVerified, onBack }) => {
  const [code, setCode] = useState("");
  const [serverMessage, setServerMessage] = useState(null);
  const [serverStatus, setServerStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Compte à rebours pour le renvoi
  useEffect(() => {
    if (resendTimer > 0) {
      const t = setTimeout(() => setResendTimer((r) => r - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendTimer]);

  const submitCode = async (e) => {
    e.preventDefault();
    if (code.length !== 6) {
      setServerMessage("Le code doit contenir 6 chiffres");
      setServerStatus("ERROR");
      return;
    }

    setLoading(true);
    try {
      // Appel CORRIGÉ : /api/auth/verify-email
      const res = await api.post(
        `/auth/verify-email?email=${encodeURIComponent(email)}&code=${code}`,
      );
      const body = res.data;

      setServerMessage(body.message || "Email vérifié !");
      setServerStatus("SUCCESS");

      if (body.status === "success") {
        // Le cookie JWT est automatiquement stocké par le navigateur
        setTimeout(() => {
          if (typeof onVerified === "function") onVerified(body);
        }, 1000);
      }
    } catch (err) {
      const data = err.response?.data;
      setServerMessage(data?.message || "Erreur de vérification");
      setServerStatus("ERROR");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;

    setLoading(true);
    try {
      // Appel CORRIGÉ : /api/auth/resend-verification
      await api.post(
        `/auth/resend-verification?email=${encodeURIComponent(email)}`,
      );
      setServerMessage("Nouveau code envoyé !");
      setServerStatus("SUCCESS");
      setResendTimer(60); // 60 secondes de cooldown
    } catch (err) {
      const data = err.response?.data;
      setServerMessage(data?.message || "Impossible de renvoyer");
      setServerStatus("ERROR");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Vérification d'email</h2>
        <p className="text-sm text-gray-600 mt-2">
          Un code à 6 chiffres a été envoyé à <br />
          <strong>{email}</strong>
        </p>
      </div>

      {serverMessage && (
        <div
          className={`p-3 rounded-md text-sm border mb-4 ${
            serverStatus === "SUCCESS"
              ? "bg-green-50 text-green-800 border-green-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          {serverMessage}
        </div>
      )}

      <form onSubmit={submitCode} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Code de vérification
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "").slice(0, 6);
              setCode(val);
            }}
            className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm outline-none tracking-[0.5em] text-center font-mono text-lg focus:border-second"
            placeholder="______"
          />
        </div>

        <button
          type="submit"
          disabled={loading || code.length !== 6}
          className="w-full flex items-center justify-center text-white text-base font-medium py-3.5 px-4 bg-second rounded-lg hover:bg-second/90 focus:ring-4 focus:ring-second/30 focus:outline-none transition-all disabled:opacity-70"
        >
          {loading ? (
            <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            "Valider le code"
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onBack && onBack()}
          className="text-sm text-gray-500 hover:text-gray-800"
        >
          ← Retour à la connexion
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={resendTimer > 0 || loading}
          className="text-sm text-second hover:underline disabled:text-gray-400 disabled:no-underline"
        >
          {resendTimer > 0 ? `Renvoyer (${resendTimer}s)` : "Renvoyer le code"}
        </button>
      </div>
    </div>
  );
};

export default EmailVerification;
