import { Card } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import axios from "axios";

import { toast } from "react-toastify";

import { IoIosArrowRoundForward } from "react-icons/io";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email"),
});

type ForgotPasswordForm = z.infer<
  typeof forgotPasswordSchema
>;

function ForgotPasswordEmail() {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(
      forgotPasswordSchema,
    ),
  });

  const onSubmit = async (
    data: ForgotPasswordForm,
  ) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/auth/forgot-password",
        data,
      );

      toast.success(
        response.data.message,
      );

      reset();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Something went wrong",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md rounded-2xl shadow-lg border border-slate-200">
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Forgot Password
            </h1>

            <p className="text-sm text-slate-500">
              Enter your registered email
              address to receive a reset
              password link.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(
              onSubmit,
            )}
            className="space-y-5"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Email Address
              </label>

              <Input
                type="email"
                placeholder="Enter your email"
                className="h-11"
                {...register("email")}
              />

              {errors.email && (
                <p className="text-sm text-red-500">
                  {
                    errors.email
                      .message
                  }
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-blue-900 hover:bg-blue-800 text-white"
            >
              {isSubmitting
                ? "Sending..."
                : "Send Reset Link"}

              <IoIosArrowRoundForward className="ml-1 size-5" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}

export default ForgotPasswordEmail;