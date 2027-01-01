
import { useState } from "react";
import { toast } from "react-toastify"
import {useNavigate} from "react-router-dom"
import Card from "../../../components/settings/Card";
import PasswordVerificationModal from "../../popups/PasswordVerificationModal";
import { useAuthStore } from "../../../store/useAuthStore";


const SecuritySection = () => {
  const navigate = useNavigate();

  const deleteAccount = useAuthStore((state) => state.deleteAccount);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);

  const actions = {
    twoFactor: {
      title: "Enable Two-Factor Authentication",
      description: "Verify your password before setting up two-factor authentication.",
    },
    changePassword: {
      title: "Verify Your Identity",
      description: "Enter your current password before changing your password.",
    },
    deleteAccount: {
      title: "Delete Your Account",
      description: "Verify your password to permanently delete your account and all associated data.",
    },
  };

  const openVerification = (action) => {
    setSelectedAction(action);
    setIsVerifyOpen(true);
  };


  const handleVerify = async (currentPassword) => {
    try {
      setLoading(true);

      switch (selectedAction) {
        case "twoFactor":
          // TODO: Call 2FA setup API
          console.log("Verify and enable 2FA", currentPassword);
          break;

        case "changePassword":
          // TODO: Call change password API
          console.log("Verify and change password", currentPassword);
          break;

        case "deleteAccount": {
          const success = await deleteAccount(currentPassword);

          if (success === true) {
            toast.success("Account deleted successfully.");

            setIsVerifyOpen(false);
            setSelectedAction(null);

            navigate("/sign-in", { replace: true });
          }

          return;
        }

        default:
          return;
      }

    } catch (error) {
      console.error("Security action failed:", error);

      // Let PasswordVerificationModal display the backend error
      throw error;

    } finally {
      setLoading(false);
    }
  };


  const currentAction = selectedAction
    ? actions[selectedAction]
    : null;

  return (
    <>
      <div className="max-w-3xl space-y-6">

        <Card
          title="Security"
          subtitle="Manage your account security"
        >
          {/* Two-Factor Authentication */}
          <div className="flex items-center justify-between py-4 border-b border-neutral-800">
            <div>
              <p className="font-medium">
                Two-Factor Authentication
              </p>

              <p className="text-sm text-gray-400">
                Add an extra layer of security
              </p>
            </div>

            <button
              onClick={() => openVerification("twoFactor")}
              className="border border-neutral-800 text-sm px-4 py-1.5 rounded-lg hover:bg-neutral-800 transition"
            >
              Enable
            </button>
          </div>

          {/* Change Password */}
          <div className="flex items-center justify-between pt-4">
            <div>
              <p className="font-medium">
                Change Password
              </p>

              <p className="text-sm text-gray-400">
                Update your password regularly
              </p>
            </div>

            <button
              onClick={() => openVerification("changePassword")}
              className="border border-neutral-800 text-sm px-4 py-1.5 rounded-lg hover:bg-neutral-800 transition"
            >
              Update
            </button>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card
          title="🚨 Danger Zone"
          subtitle="Irreversible account actions"
          danger
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-red-500">
                Delete Account
              </p>

              <p className="text-sm text-gray-400">
                Permanently delete your account and all data
              </p>
            </div>

            <button
              onClick={() => openVerification("deleteAccount")}
              className="bg-red-500 hover:bg-red-600 text-sm px-4 py-1.5 rounded-lg font-medium transition"
            >
              Delete Account
            </button>
          </div>
        </Card>

      </div>

      {/* Password Verification Modal */}
      <PasswordVerificationModal
        isOpen={isVerifyOpen}
        onClose={() => {
          if (!loading) {
            setIsVerifyOpen(false);
            setSelectedAction(null);
          }
        }}
        onVerify={handleVerify}
        loading={loading}
        title={currentAction?.title}
        description={currentAction?.description}
      />
    </>
  );
};

export default SecuritySection;
