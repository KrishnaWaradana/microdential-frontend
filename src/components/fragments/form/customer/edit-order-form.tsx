"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useEditOrder } from "@/features/order/use-edit-order";
import { useGetOrderById } from "@/features/order/use-get-order-by-id";
import { useRouter } from "next/navigation";
import { RefreshCw, AlertCircle, MapPin, Navigation } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import Button from "@/components/ui/button/button";
import { useEffect } from "react";

interface EditOrderFormProps {
  id: number;
}

export default function EditOrderForm({ id }: EditOrderFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: order, isLoading: isFetching } = useGetOrderById(id);
  const { mutateAsync: doUpdateAsync, isPending, error } = useEditOrder();

  const errorMsg =
    (error as any)?.response?.data?.message || // eslint-disable-line @typescript-eslint/no-explicit-any
    (error as Error)?.message ||
    null;

  const formik = useFormik({
    initialValues: {
      pickup: "",
      destination: "",
    },
    validationSchema: Yup.object({
      pickup: Yup.string().required("Pickup location is required"),
      destination: Yup.string().required("Destination is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await doUpdateAsync({ id, payload: values });
        await queryClient.invalidateQueries({ queryKey: ["orders"] });
        router.push("/customer");
      } catch (err) {
        console.error("Update failed:", err);
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Pre-fill form when order data is loaded
  useEffect(() => {
    if (order) {
      formik.setValues({
        pickup: order.pickup,
        destination: order.destination,
      });
    }
  }, [order]); // eslint-disable-line react-hooks/exhaustive-deps

  if (isFetching) {
    return (
      <div className="flex justify-center py-10">
        <RefreshCw className="h-6 w-6 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <form className="bg-white space-y-4 p-4 border rounded-xl shadow-sm" onSubmit={formik.handleSubmit}>
      {errorMsg && (
        <div className="flex items-center gap-2 rounded bg-red-50 border border-red-200 p-3">
          <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Location</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MapPin className="h-5 w-5 text-gray-400" />
          </div>
          <input
            name="pickup"
            type="text"
            value={formik.values.pickup}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`block w-full pl-10 pr-3 py-2.5 sm:text-sm rounded-lg border focus:ring-2 focus:outline-none transition-shadow ${
              formik.touched.pickup && formik.errors.pickup
                ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"
            }`}
            placeholder="e.g. Jakarta Pusat"
          />
        </div>
        {formik.touched.pickup && formik.errors.pickup && (
          <p className="mt-1.5 text-sm text-red-600">{formik.errors.pickup}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Navigation className="h-5 w-5 text-gray-400" />
          </div>
          <input
            name="destination"
            type="text"
            value={formik.values.destination}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`block w-full pl-10 pr-3 py-2.5 sm:text-sm rounded-lg border focus:ring-2 focus:outline-none transition-shadow ${
              formik.touched.destination && formik.errors.destination
                ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"
            }`}
            placeholder="e.g. Bandung"
          />
        </div>
        {formik.touched.destination && formik.errors.destination && (
          <p className="mt-1.5 text-sm text-red-600">{formik.errors.destination}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button 
          type="submit" 
          disabled={formik.isSubmitting || isPending || !order}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center min-w-[120px]"
        >
          {isPending ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Save Changes"}
        </button>
      </div>
      
      {order && order.status !== "CREATED" && (
        <p className="text-xs text-orange-600 text-right mt-2">
          You can only edit orders that are still in CREATED status.
        </p>
      )}
    </form>
  );
}
