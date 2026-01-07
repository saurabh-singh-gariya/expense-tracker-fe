import React, { useState } from "react";
import { toast } from "react-toastify";
import { FaInfoCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../components/Inputs/Input";
import { validateEmail, validatePassword } from "../../utils/helper"; 
import { signupUser, uploadImage } from "../../api/userApi";
import ProfilePictureUpload from "../../components/Inputs/ProfilePictureUpload";
import AuthLayout from "../../components/Layout/AuthLayout";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!validatePassword(password)) {
      setError(
        "Password must be at least 8 characters long and contain a mix of letters, numbers, and special characters"
      );
      return;
    }

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("password", password);

    const imageFormData = new FormData();
    imageFormData.append("image", image as Blob);

    try {
      let imageUrl = "";
      if (image) {
        imageUrl = await uploadImage(imageFormData);
        formData.append("profileImageUrl", imageUrl["imageUrl"]);
      }
      await signupUser(formData);
      toast.success("Signup successful! Please log in.");
      navigate("/login");
      // Handle successful signup (e.g., redirect or show a success message)
    } catch (error: unknown) {
      setError("Signup failed. Please try again.");
      // Type-safe error handling
      let errorMessage = "Signup failed. Please try again.";
      if (error && typeof error === 'object' && 'response' in error) {
        const apiError = error as { response?: { data?: { message?: string } | string } };
        if (typeof apiError.response?.data === 'string') {
          errorMessage = apiError.response.data;
        } else if (apiError.response?.data && typeof apiError.response.data === 'object') {
          errorMessage = apiError.response.data.message || errorMessage;
        }
      }
      toast.error(errorMessage);
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-[100%] h-auto mt-10 md:mt-0 flex flex-col justify-center md:h-full">
        <h3 className="text-xl font-semibold text-black dark:text-white">Create an Account</h3>
        <p className="text-xs text-slate-700 dark:text-gray-400 mt-[5px] mb-6">
          Join us today by entering your details below.
        </p>

        <form onSubmit={handleSignup}>
          {/* //Profile picture upload component */}
          <ProfilePictureUpload image={image} setImage={setImage} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="text"
              placeholder="John Doe"
              label="Full Name"
              value={fullName}
              onChange={({ target }) => {
                setFullName(target.value);
                setError("");
              }}
            />
            <Input
              type="text"
              placeholder="johnDoe@gmail.com"
              label="Email Address"
              value={email}
              onChange={({ target }) => {
                setEmail(target.value);
                setError("");
              }}
            />

            <Input
              type="password"
              placeholder="Min 8 Characters"
              label={
                <div className="flex items-center gap-2">
                  Password
                  <PasswordTooltip />
                </div>
              }
              value={password}
              onChange={({ target }) => {
                setPassword(target.value);
                setError("");
              }}
            />
            <Input
              type="password"
              placeholder="Re-enter Password"
              label="Confirm Password"
              value={confirmPassword}
              onChange={({ target }) => {
                setConfirmPassword(target.value);
                setError("");
              }}
            />
          </div>

          {error && <p className="text-red-500 dark:text-red-400 text-xs mt-2">{error}</p>}

          <button type="submit" className=" btn-primary">
            SIGN UP
          </button>

          <p className="text-[13px] text-slate-800 dark:text-gray-300 mt-3">
            Already have an Account?
            <Link
              to="/login"
              className="ml-0.5 font-medium underline text-primary cursor-pointer"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

const PasswordTooltip = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <FaInfoCircle
        className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 cursor-pointer text-sm transition-colors"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      />

      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10">
          <div className="bg-gray-800 dark:bg-gray-700 text-white dark:text-gray-100 text-xs rounded-lg p-3 shadow-lg dark:shadow-gray-900/50 w-64 transition-colors">
            <div className="font-semibold mb-2">Password Requirements:</div>
            <ul className="space-y-1">
              <li>• At least 8 characters long</li>
              <li>• Contains uppercase letters (A-Z)</li>
              <li>• Contains lowercase letters (a-z)</li>
              <li>• Contains numbers (0-9)</li>
              <li>• Contains special characters (!@#$%^&*)</li>
            </ul>
            {/* Tooltip arrow */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div className="border-4 border-transparent border-t-gray-800 dark:border-t-gray-700"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Signup;
