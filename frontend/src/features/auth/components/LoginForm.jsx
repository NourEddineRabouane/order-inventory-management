import { FaLock, FaUser } from "react-icons/fa";
import useLoginForm from "../hooks/useLoginForm";
import useLoginMutation from "../hooks/useLoginMutation";
import { useNavigate } from "react-router";

const LoginForm = ({ onEmailNotVerified }) => {
  const {
    updateEmail,
    updatePassword,
    handleSubmitForm,
    validateFields,
    errors,
  } = useLoginForm();

  const navigate = useNavigate();

  const { mutate, isPending, data, error, isError } = useLoginMutation();

  const submitForm = (formData) => {
    mutate(formData, {
      onSuccess: (body) => {
        const role = body?.user?.role;
        role === "CLIENT" ? navigate("/client") : navigate("/admin/dashboard");
      },
      onError: (err) => {
        if (err.response?.data?.status === "EMAIL_NOT_VERIFIED") {
          onEmailNotVerified?.(formData.email);
        }
      },
    });
  };

  const serverMessage = data?.message ?? error?.response?.data?.message;
  const serverStatus =
    data?.status ?? error?.response?.data?.status ?? (isError ? "ERROR" : null);

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="mb-10">
        <span className="text-second font-semibold text-sm uppercase tracking-wider">
          Portail Client
        </span>
        <h1 className="text-3xl md:text-4xl mt-2 font-bold text-gray-900">
          Connexion
        </h1>
        <p className="text-gray-600 mt-3 leading-relaxed">
          Accédez à votre catalogue, vos commandes et votre historique.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmitForm(submitForm)} className="space-y-6">
        {serverMessage && (
          <div
            className={`p-3 rounded-md text-sm border ${
              serverStatus === "SUCCESS"
                ? "bg-green-50 text-green-800 border-green-200"
                : serverStatus === "EMAIL_NOT_VERIFIED"
                  ? "bg-yellow-50 text-yellow-800 border-yellow-200"
                  : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            {serverMessage}
          </div>
        )}
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaUser className="text-gray-400 w-4 h-4" />
            </div>
            <input
              type="email"
              id="email"
              className="block w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-second/50 focus:border-second transition-colors outline-none"
              placeholder="name@gmail.com"
              onChange={(event) => updateEmail(event.target.value)}
              onBlur={() => validateFields()}
            />
          </div>
          {errors?.email && (
            <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Mot de passe
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaLock className="text-gray-400 w-4 h-4" />
            </div>
            <input
              type="password"
              id="password"
              className="block w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-second/50 focus:border-second transition-colors outline-none"
              placeholder="••••••••"
              onChange={(event) => updatePassword(event.target.value)}
              onBlur={() => validateFields()}
            />
          </div>
          {errors?.password && (
            <p className="mt-1.5 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full text-white text-base font-medium py-3.5 px-4 bg-second rounded-lg hover:bg-second/90 focus:ring-4 focus:ring-second/30 focus:outline-none transition-all cursor-pointer"
        >
          {isPending ? (
            <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            "Se connecter"
          )}
        </button>
      </form>

      {/* Footer info */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-600 leading-relaxed">
          <span className="font-semibold text-gray-900">
            Pas encore de compte ?
          </span>{" "}
          Les accès sont créés par votre administrateur commercial. Contactez-le
          pour obtenir vos identifiants.
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
