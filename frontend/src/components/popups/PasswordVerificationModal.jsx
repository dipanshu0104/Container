
import { useState } from "react";
import { LockKeyhole, Eye, EyeOff, ShieldCheck } from "lucide-react";
import Modal from "./Model";

const PasswordVerificationModal = ({
  isOpen,
  onClose,
  onVerify,
  loading = false,
  title = "Verify your identity",
  description = "Enter your current password to continue with this action.",
}) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    setCurrentPassword("");
    setError("");
    setShowPassword(false);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentPassword.trim()) {
      setError("Please enter your current password.");
      return;
    }

    try {
      setError("");

      await onVerify(currentPassword);

      setCurrentPassword("");
      setShowPassword(false);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Password verification failed. Please try again."
      );
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={title}
      width="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Icon and Description */}
        <div className="flex flex-col items-center text-center gap-3 py-2">

          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20">
            <LockKeyhole
              size={25}
              className="text-blue-500"
            />
          </div>

          <p className="text-sm text-neutral-400 max-w-xs">
            {description}
          </p>
        </div>

        {/* Password Input */}
        <div className="space-y-2">

          <label className="block text-sm font-medium text-neutral-300 mb-3 ml-0.5">
            Current Password
          </label>

          <div className={`
            relative flex items-center
            border rounded-lg
            bg-neutral-900
            transition-colors
            ${error
              ? "border-red-500/60"
              : "border-white/10 focus-within:border-blue-500/60"
            }
          `}>

            <input
              type={showPassword ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={loading}
              className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="px-4 text-neutral-500 hover:text-white transition-colors"
              tabIndex={-1}
            >
              {showPassword
                ? <EyeOff size={18} />
                : <Eye size={18} />
              }
            </button>

          </div>

          {error && (
            <p className="text-xs text-red-400">
              {error}
            </p>
          )}

        </div>

        {/* Security Message */}
        <div className="flex items-start gap-2 rounded-lg bg-neutral-900/70 border border-white/5 p-3">

          <ShieldCheck
            size={17}
            className="text-blue-400 shrink-0 mt-0.5"
          />

          <p className="text-xs text-neutral-500 leading-relaxed">
            Your password is used only to verify your identity
            before performing this sensitive action.
          </p>

        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading || !currentPassword.trim()}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify Password"
            )}
          </button>

        </div>

      </form>
    </Modal>
  );
};

export default PasswordVerificationModal;
