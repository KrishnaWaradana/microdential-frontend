"use client";

import Link from "next/link";
import Button from "@/components/ui/button/button";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLogin } from "@/features/auth/use-login";
import { Loader2 } from "lucide-react";

export default function LoginForm() {
  const { mutate: login, isPending } = useLogin();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: (values) => {
      login(values, {
        onError: (err: any) => {
          alert("Login failed: " + (err?.response?.data?.message || err.message));
        }
      });
    },
  });
  return (
    <div className="w-full flex justify-center">
      <div className="space-y-4 w-100">
        <form onSubmit={formik.handleSubmit}>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="text"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full mt-1 p-1 border rounded ${formik.touched.email && formik.errors.email ? 'border-red-500' : ''}`}
              placeholder="Enter email..."
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full mt-1 p-1 border rounded ${formik.touched.password && formik.errors.password ? 'border-red-500' : ''}`}
              placeholder="Enter password..."
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>
            )}
          </div>

          <div className="flex justify-center gap-2 m-5">
            <Button type="submit" disabled={isPending} className="flex items-center gap-2">
              {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
              {isPending ? "Logging in..." : "Login"}
            </Button>
          </div>
        </form>
        <div className="py-2 text-end">
          <Link
            href="/register"
            className="text-sm text-blue-500 hover:underline"
          >
            Don't have an account? Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
