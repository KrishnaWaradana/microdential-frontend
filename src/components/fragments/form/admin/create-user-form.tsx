"use client";
import Button from "@/components/ui/button/button";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useCreateUser } from "@/features/admin/use-create-user";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CreateUserForm() {
  const router = useRouter();
  const { mutate: createUser, isPending } = useCreateUser();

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
      createUser(values, {
        onSuccess: () => {
          alert("User created successfully!");
          router.push("/admin");
        },
        onError: (err: any) => {
          alert("Failed to create user: " + (err?.response?.data?.message || err.message));
        }
      });
    },
  });
  return (
    <form onSubmit={formik.handleSubmit} className="bg-white space-y-2 p-4 rounded-xl border border-gray-200 w-full">
      <div>
        <label className="text-sm font-medium">Name</label>
        <input
          type="text"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={`w-full mt-1 p-2 border rounded-lg ${formik.touched.name && formik.errors.name ? 'border-red-500' : ''}`}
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
          className={`w-full mt-1 p-2 border rounded-lg ${formik.touched.email && formik.errors.email ? 'border-red-500' : ''}`}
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
          className={`w-full mt-1 p-2 border rounded-lg ${formik.touched.password && formik.errors.password ? 'border-red-500' : ''}`}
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
          className={`w-full mt-1 p-2 border rounded-lg ${formik.touched.phone && formik.errors.phone ? 'border-red-500' : ''}`}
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
          className="w-full mt-1 p-2 border rounded-lg"
        >
          <option value="ADMIN">Admin</option>
          <option value="CUSTOMER">Customer</option>
          <option value="DRIVER">Driver</option>
        </select>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={isPending} className="flex items-center gap-2">
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {isPending ? "Creating..." : "Create"}
        </Button>
      </div>
    </form>
  );
}
