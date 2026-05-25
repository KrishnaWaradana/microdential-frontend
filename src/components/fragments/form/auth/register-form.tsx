"use client";
import Button from "@/components/ui/button/button";
import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRegister } from "@/features/auth/use-register";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      role: "CUSTOMER" as "ADMIN" | "CUSTOMER" | "DRIVER",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().min(6, "Password too short").required("Password is required"),
      phone: Yup.string().required("Phone is required"),
      role: Yup.string().oneOf(["ADMIN", "CUSTOMER", "DRIVER"]).required("Role is required"),
    }),
    onSubmit: (values) => {
      register(values, {
        onSuccess: () => {
          alert("Registration successful! Please login.");
          router.push("/login");
        },
        onError: (err: any) => {
          alert("Registration failed: " + (err?.response?.data?.message || err.message));
        }
      });
    },
  });
  return (
    <div className="w-full flex justify-center">
      <div className="bg-white space-y-2 w-100">
        <form onSubmit={formik.handleSubmit}>
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full mt-1 p-1 border rounded ${formik.touched.name && formik.errors.name ? 'border-red-500' : ''}`}
              placeholder="Enter user name..."
            />
            {formik.touched.name && formik.errors.name && <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>}
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="text"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full mt-1 p-1 border rounded ${formik.touched.email && formik.errors.email ? 'border-red-500' : ''}`}
              placeholder="Enter user email..."
            />
            {formik.touched.email && formik.errors.email && <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>}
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
              placeholder="Enter user password..."
            />
            {formik.touched.password && formik.errors.password && <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full mt-1 p-1 border rounded ${formik.touched.phone && formik.errors.phone ? 'border-red-500' : ''}`}
              placeholder="Enter user phone number..."
            />
            {formik.touched.phone && formik.errors.phone && <p className="text-red-500 text-xs mt-1">{formik.errors.phone}</p>}
          </div>

          <div>
            <label className="text-sm font-medium">Role</label>
            <select
              name="role"
              value={formik.values.role}
              onChange={formik.handleChange}
              className="w-full mt-1 p-1.5 border rounded"
            >
              <option value="ADMIN">Admin</option>
              <option value="CUSTOMER">Customer</option>
              <option value="DRIVER">Driver</option>
            </select>
          </div>

          <div className="flex justify-end p-5 gap-2">
            <Button type="submit" disabled={isPending} className="flex items-center gap-2">
              {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
              {isPending ? "Creating..." : "Create"}
            </Button>
          </div>
        </form>
        <div className="py-2 text-end">
          <Link href="/login" className="text-sm text-blue-500 hover:underline">
            Already have an account? Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
