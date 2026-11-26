import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../../redux/authSlice";
import { useAppDispatch, useAppSelector } from "../../redux/store";
const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") === "recruiter" ? "recruiter" : "jobseeker";
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading } = useAppSelector((s) => s.auth);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      role: initialRole
    }
  });
  const selectedRole = watch("role");
  const onSubmit = async (values) => {
    const result = await dispatch(registerUser(values));
    if (registerUser.fulfilled.match(result)) {
      toast.success("Account created successfully.");
      if (result.payload.user.role === "recruiter") {
        navigate("/recruiter/company", { replace: true });
      } else {
        navigate("/seeker/profile", { replace: true });
      }
    } else {
      toast.error(result.payload || "Registration failed");
    }
  };
  return <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Create your Meridian account
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Select your role to unlock the candidate or hiring team workspace.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">
              Account Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
    type="button"
    onClick={() => setValue("role", "jobseeker")}
    className={`rounded-lg border p-3 text-left transition-colors ${selectedRole === "jobseeker" ? "border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"}`}
  >
                <p className="text-sm font-semibold">Job Seeker</p>
                <p className="mt-0.5 text-xs opacity-80">Apply & track roles</p>
              </button>
              <button
    type="button"
    onClick={() => setValue("role", "recruiter")}
    className={`rounded-lg border p-3 text-left transition-colors ${selectedRole === "recruiter" ? "border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"}`}
  >
                <p className="text-sm font-semibold">Recruiter</p>
                <p className="mt-0.5 text-xs opacity-80">Post jobs & hire talent</p>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
              Full Name
            </label>
            <input
    type="text"
    {...register("fullName", {
      required: "Full name is required",
      minLength: { value: 2, message: "At least 2 characters" }
    })}
    placeholder="Rohan Kulkarni"
    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
  />
            {errors.fullName && <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.fullName.message}
              </p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                Email Address
              </label>
              <input
    type="email"
    {...register("email", { required: "Email is required" })}
    placeholder="rohan@example.in"
    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
  />
              {errors.email && <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.email.message}
                </p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                Phone Number
              </label>
              <input
    type="tel"
    {...register("phone")}
    placeholder="+91 98201 23456"
    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
  />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
              Password
            </label>
            <input
    type="password"
    {...register("password", {
      required: "Password is required",
      minLength: { value: 6, message: "Minimum 6 characters" }
    })}
    placeholder="Minimum 6 characters"
    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
  />
            {errors.password && <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.password.message}
              </p>}
          </div>

          <button
    type="submit"
    disabled={loading}
    className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60 transition-colors"
  >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>;
};
export {
  RegisterPage
};
