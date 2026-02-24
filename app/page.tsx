"use client";

import { useRouter } from "next/navigation";
import { useActionState } from "react";

const initialState = { id: "", success: false, error: "" };

export default function Home() {
  const { push } = useRouter();
  const [state, action, pending] = useActionState(
    (_prevState: any, formData: FormData) => {
      const id = formData.get("userId") as string;

      if (isNaN(Number(id)) || id.trim() === "") {
        return {
          id: "",
          success: false,
          error: "Please enter a valid userId (number).",
        };
      }

      push(`/${id}`);

      return { id, success: true, error: "" };
    },
    initialState,
  );

  return (
    <div className="flex flex-col gap-1 mb-2">
      <form action={action} className="flex w-full gap-2">
        <input
          type="text"
          name="userId"
          placeholder="Enter a userId"
          className="border p-2 rounded mb-4"
        />
        <button type="submit" disabled={pending}>
          Submit
        </button>
      </form>
      {!state.success && (
        <div className="text-red-500 font-bold">{state.error}</div>
      )}
    </div>
  );
}
