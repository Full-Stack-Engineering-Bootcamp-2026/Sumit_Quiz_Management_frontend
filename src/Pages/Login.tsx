import { useState } from "react";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { useDispatch } from "react-redux";

import type { AppDispatch } from "@/Store/store";

import { login as loginAction } from "@/Store/slices/authSlice";


import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import { GoShieldCheck } from "react-icons/go";

import { MdLoop } from "react-icons/md";

import { FaQuestionCircle } from "react-icons/fa";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email"),

  password: z
    .string()
    .min(1, "Password is required"),
});

type LoginFormData =
  z.infer<typeof loginSchema>;

function Login() {
  const navigate =
    useNavigate();

  const dispatch =
    useDispatch<AppDispatch>();

  const [showPassword, setShowPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<LoginFormData>({
    resolver:
      zodResolver(loginSchema),
  });

  const onSubmit = async (
    data: LoginFormData,
  ) => {
    try {
      const response =
        await login(data);

      const { token, user } =
        response.data.data;

      dispatch(
        loginAction({
          token,
          user,
        }),
      );

      toast.success(
        response.data.message ||
          "Login successful",
      );

      if (
        user.role === "ADMIN"
      ) {
        navigate(
          "/admin-dashboard",
        );
      } else if (
        user.role === "USER"
      ) {
        navigate(
          "/user-dashboard",
        );
      } else {
        navigate("/login");
      }
    } catch (error: any) {
      toast.error(
        error?.response?.data
          ?.message ||
          "Login failed",
      );
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-50 overflow-hidden px-4">
      <div className="absolute -bottom-20 -left-20 w-[450px] h-[350px] bg-blue-300/30 blur-[120px] rounded-full" />

      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-indigo-300/40 blur-[120px] rounded-full" />

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <FaQuestionCircle className="size-14 text-blue-900" />
          </div>

          <h1 className="text-3xl font-bold text-blue-900">
            QUIZ SYSTEM
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Secure access to the
            quiz management
            platform.
          </p>
        </div>

        <Card className="border border-slate-200 shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Login
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Enter your
                credentials to
                continue.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(
                onSubmit,
              )}
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label>
                  Email Address
                </Label>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />

                  <Input
                    placeholder="Enter your email"
                    className="pl-10 h-11"
                    {...register(
                      "email",
                    )}
                  />
                </div>

                {errors.email && (
                  <p className="text-sm text-red-500">
                    {
                      errors.email
                        .message
                    }
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>
                  Password
                </Label>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />

                  <Input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    className="pl-10 pr-10 h-11"
                    {...register(
                      "password",
                    )}
                  />

                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {showPassword ? (
                      <EyeOff
                        onClick={() =>
                          setShowPassword(
                            false,
                          )
                        }
                        className="size-4 text-slate-400 cursor-pointer"
                      />
                    ) : (
                      <Eye
                        onClick={() =>
                          setShowPassword(
                            true,
                          )
                        }
                        className="size-4 text-slate-400 cursor-pointer"
                      />
                    )}
                  </div>
                </div>

                {errors.password && (
                  <p className="text-sm text-red-500">
                    {
                      errors
                        .password
                        .message
                    }
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={
                  isSubmitting
                }
                className="w-full h-11 bg-blue-900 hover:bg-blue-800"
              >
                {isSubmitting
                  ? "Logging in..."
                  : "Login"}
              </Button>
            </form>

            <button
              onClick={() =>
                navigate(
                  "/forgot-password",
                )
              }
              className="text-sm text-blue-700 hover:underline w-full text-center"
            >
              Forgot Password?
            </button>
          </CardContent>
        </Card>

        <div className="flex justify-between mt-5 text-xs text-slate-500 px-2">
          <div className="flex items-center gap-1">
            <GoShieldCheck />
            Secure Access
          </div>

          <div className="flex items-center gap-1">
            <MdLoop />
            Version Controlled
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;