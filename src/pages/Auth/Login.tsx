import React, { useEffect, useState } from "react";
import AuthLayout from "../../components/Layout/AuthLayout";

import Input from "../../components/Inputs/Input";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import type { LoginPayload } from "../../types/type";
import { login } from "../../store/authSlice";
import { FaSpinner } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { isAuthenticated, loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate email format if email is provided
    if (email && !validateEmail(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    // Validate password length if password is provided
    // Note: We check password exists AND length, not OR
    if (password && password.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }

    // Check if required fields are filled
    if (!email || !password) {
      setFormError("Please fill in all fields.");
      return;
    }

    const credentials: LoginPayload = {
      email,
      password,
    };

    dispatch(login(credentials));
  };

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black dark:text-white">Welcome Back!</h3>
        <p className="text-xs text-slate-700 dark:text-gray-400 mt-[5px] mb-6">
          Please enter your details to log in.
        </p>

        <form onSubmit={handleLoginSubmit}>
          <Input
            type="text"
            placeholder="johnDoe@gmail.com"
            label="Email Address"
            value={email}
            onChange={({ target }) => {
              setEmail(target.value);
              setFormError("");
            }}
          />

          <Input
            type="password"
            placeholder="Min 8 Characters"
            label="Password"
            value={password}
            onChange={({ target }) => {
              setPassword(target.value);
              setFormError("");
            }}
          />

          {formError && (
            <p className="text-red-500 dark:text-red-400 text-xs mt-2">{formError}</p>
          )}

          {/* //if loading show spinner on button and disable it */}
          <button
            type="submit"
            className={`btn-primary ${loading ? "cursor-not-allowed" : ""}`}
            disabled={!email || !password || !!formError || loading}
          >
            {loading ? (
              <FaSpinner className="inline animate-spin h-5 w-5 mr-2" />
            ) : (
              "LOGIN"
            )}
          </button>

          <p className="text-[13px] text-slate-800 dark:text-gray-300 mt-3">
            Don't have an Account?
            <Link
              to="/signup"
              className="ml-0.5 font-medium underline text-primary cursor-pointer"
            >
              SignUp
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
