import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useUser } from '../context/UserContext';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const { email, password } = data;
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      if (response.status === 200) {
        const { data: responseData } = response.data;
        const token = responseData.access_token;
        const userData = responseData.user;

        login(userData, token);
        alert("Login successful");
        reset();

        switch (userData.role) {
          case 'admin':
            navigate("/admin/dashboard");
            break;
          case 'worker':
            navigate("/worker/dashboard");
            break;
          case 'user':
          default:
            navigate("/user/homepage");
            break;
        }
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-base-100 shadow-xl rounded-lg">
        <h2 className="text-2xl font-bold text-center text-primary">Login Now</h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Email *</span>
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
            />
            {errors.email && <span className="text-red-500 text-sm">Email is required</span>}
          </div>

          {/* Password with Toggle */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Password *</span>
            </label>
            <div className="relative">
              <input
                {...register("password", { required: true })}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input input-bordered w-full pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <span className="text-red-500 text-sm">Password is required</span>}
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between text-sm">
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-sm mr-2" />
              <span className="label-text">Remember me</span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-full rounded-full mt-2"
            disabled={isLoading}
          >
            {isLoading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>

        {/* Links */}
        <div className="flex justify-between text-sm mt-4 text-primary">
          <p className="text-sm text-center">
            Don't have an account?{' '}
            <button onClick={() => navigate('/register')} className="link link-hover font-semibold">Click here</button>
          </p>
          <button onClick={() => navigate('/forget-password')} className="link link-hover">Forgot password?</button>
        </div>
      </div>
    </div>
  );
}
