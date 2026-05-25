"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useCreateOrder } from "@/features/order/use-create-order";
import { useRouter } from "next/navigation";
import { RefreshCw, AlertCircle } from "lucide-react";
import Button from "@/components/ui/button/button";
import { getUserIdFromToken } from "@/libs/options";

export default function CreateOrderForm() {
  const router = useRouter();
  const { mutate: doCreate, isPending, error } = useCreateOrder();
  
  const currentUserId = getUserIdFromToken() || "";

  const errorMsg =
    (error as any)?.response?.data?.message || // eslint-disable-line @typescript-eslint/no-explicit-any
    (error as Error)?.message ||
    null;

  const formik = useFormik({
    initialValues: {
      customerId: currentUserId,
      pickup: "",
      destination: "",
    },
    validationSchema: Yup.object({
      customerId: Yup.number().required("Customer ID is required").positive().integer(),
      pickup: Yup.string().required("Pickup location is required"),
      destination: Yup.string().required("Destination is required"),
    }),
    onSubmit: (values, { setSubmitting }) => {
      doCreate(
        { customerId: Number(values.customerId), pickup: values.pickup, destination: values.destination },
        {
          onSuccess: () => router.push("/customer"),
          onSettled: () => setSubmitting(false),
        }
      );
    },
  });

  return (
    <form className="bg-white space-y-3" onSubmit={formik.handleSubmit}>
      {errorMsg && (
        <div className="flex items-center gap-2 rounded bg-red-50 border border-red-200 p-3">
          <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      )}

      <div>
        <label className="text-sm font-medium">Customer ID</label>
        <input
          type="number"
          name="customerId"
          value={formik.values.customerId}
          readOnly
          className="w-full mt-1 p-2 border rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
          placeholder="Customer ID..."
        />
        {formik.touched.customerId && formik.errors.customerId && (
          <p className="text-xs text-red-600 mt-0.5">{formik.errors.customerId}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Pickup</label>
        <input
          type="text"
          name="pickup"
          value={formik.values.pickup}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={`w-full mt-1 p-2 border rounded-lg ${formik.touched.pickup && formik.errors.pickup ? 'border-red-500' : ''}`}
          placeholder="Enter pickup location..."
        />
        {formik.touched.pickup && formik.errors.pickup && (
          <p className="text-xs text-red-600 mt-0.5">{formik.errors.pickup}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Destination</label>
        <input
          type="text"
          name="destination"
          value={formik.values.destination}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={`w-full mt-1 p-2 border rounded-lg ${formik.touched.destination && formik.errors.destination ? 'border-red-500' : ''}`}
          placeholder="Enter destination location..."
        />
        {formik.touched.destination && formik.errors.destination && (
          <p className="text-xs text-red-600 mt-0.5">{formik.errors.destination}</p>
        )}
      </div>

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={formik.isSubmitting || isPending}>
          {isPending ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Create"}
        </Button>
      </div>
    </form>
  );
}
