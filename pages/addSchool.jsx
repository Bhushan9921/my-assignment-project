import { useForm } from "react-hook-form";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const res = await fetch("/api/addSchool", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    alert(result.message || "Error occurred");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl mb-4 font-bold">Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <input {...register("name", { required: true })} placeholder="School Name" className="w-full border p-2" />
        {errors.name && <p className="text-red-500">Name is required</p>}

        <input {...register("address", { required: true })} placeholder="Address" className="w-full border p-2" />
        <input {...register("city", { required: true })} placeholder="City" className="w-full border p-2" />
        <input {...register("state", { required: true })} placeholder="State" className="w-full border p-2" />
        <input {...register("contact", { required: true })} placeholder="Contact Number" className="w-full border p-2" />

        <input {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })} placeholder="Email" className="w-full border p-2" />
        {errors.email_id && <p className="text-red-500">Valid email is required</p>}

        <input {...register("image")} placeholder="Image filename (e.g., school1.jpg)" className="w-full border p-2" />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
