import { FaCircle } from "react-icons/fa";

import LoginForm from "../components/LoginForm";
import EmailVerification from "../components/EmailVerification";
import { useState } from "react";

const Login = () => {
  // For controlling email verification
  const [verificationEmail, setVerificationEmail] = useState(null);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* ─── Left Panel : Branding ─── */}
      <div className="relative md:w-5/12 lg:w-1/3 bg-second text-main flex flex-col justify-between p-8 md:p-10 lg:p-12">
        {/* Decorative clip-path for mobile only */}
        <div className="absolute inset-0 [clip-path:polygon(0%_0%,100%_0%,0%_100%)] bg-white/5 md:hidden pointer-events-none" />

        <div className="relative z-10">
          <h1 className="text-xl uppercase font-bold tracking-wide">
            boissons du souss
          </h1>
          <p className="text-main/90 mt-3 max-w-xs leading-relaxed">
            Espace client — commandez vos produits et suivez vos livraisons.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 mt-6 md:mt-0">
          <FaCircle className="text-green-400 text-xs" />
          <span className="text-sm font-medium tracking-wider">
            AGADIR, MAROC
          </span>
        </div>
      </div>

      {/* ─── Right Panel : Form ─── */}
      <div className="flex-1 bg-white flex items-center justify-center p-6 md:p-12 lg:p-16">
        {verificationEmail ? (
          <EmailVerification
            email={verificationEmail}
            onVerified={() => setVerificationEmail(null)}
            onBack={() => setVerificationEmail(null)}
          />
        ) : (
          <LoginForm
            onEmailNotVerified={(email) => setVerificationEmail(email)}
          />
        )}
      </div>
    </div>
  );
};

export default Login;
