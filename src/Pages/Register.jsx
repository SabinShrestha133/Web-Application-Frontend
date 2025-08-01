import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useUser } from '../context/UserContext';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const {
      firstName,
      lastName,
      address,
      phone,
      email,
      password,
      confirmPassword,
    } = data;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/register",
        {
          firstName,
          lastName,
          address,
          phone,
          email,
          password,
        },
        {
          withCredentials: true, // ✅ Important for CORS with credentials
        }
      );

      if (response.status === 201 || response.status === 200) {
        const { data: responseData } = response.data;
        const token = responseData.access_token;
        const userData = responseData.user || {
          firstname: firstName,
          lastname: lastName,
          email: email,
          address: address,
          phone: phone
        };
        
        login(userData, token);
        alert("Registration successful");
        reset();
        navigate("/homepage");
      }
    } catch (error) {
      console.error("Registration failed:", error);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-base-100 shadow-xl rounded-lg">
        <h2 className="text-2xl font-bold text-center text-primary">Create Account</h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* First & Last Name */}
          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="label">First Name *</label>
              <input
                {...register("firstName", { required: true })}
                type="text"
                placeholder="First Name"
                className="input input-bordered w-full"
              />
              {errors.firstName && <span className="text-red-500 text-sm">Required</span>}
            </div>
            <div className="w-1/2">
              <label className="label">Last Name *</label>
              <input
                {...register("lastName", { required: true })}
                type="text"
                placeholder="Last Name"
                className="input input-bordered w-full"
              />
              {errors.lastName && <span className="text-red-500 text-sm">Required</span>}
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="label">Address *</label>
            <select
              {...register("address", { required: true })}
              className="select select-bordered w-full"
              defaultValue=""
            >
              <option value="" disabled>Select your address</option>
              <option>Kathmandu</option>
              <option>Lalitpur</option>
              <option>Bhaktapur</option>
              <option>Pokhara</option>
              <option>Butwal</option>
            </select>
            {errors.address && <span className="text-red-500 text-sm">Required</span>}
          </div>

          {/* Phone */}
          <div>
            <label className="label">Phone Number *</label>
            <input
              {...register("phone", { required: true })}
              type="tel"
              placeholder="98XXXXXXXX"
              className="input input-bordered w-full"
            />
            {errors.phone && <span className="text-red-500 text-sm">Required</span>}
          </div>

          {/* Email */}
          <div>
            <label className="label">Email Address *</label>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="you@example.com"
              className="input input-bordered w-full"
            />
            {errors.email && <span className="text-red-500 text-sm">Required</span>}
          </div>

          {/* Password */}
          <div>
            <label className="label">Password *</label>
            <input
              {...register("password", { required: true, minLength: 6 })}
              type="password"
              placeholder="Enter password"
              className="input input-bordered w-full"
            />
            {errors.password && <span className="text-red-500 text-sm">Minimum 6 characters</span>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="label">Confirm Password *</label>
            <input
              {...register("confirmPassword", { required: true })}
              type="password"
              placeholder="Confirm password"
              className="input input-bordered w-full"
            />
            {errors.confirmPassword && <span className="text-red-500 text-sm">Required</span>}
          </div>

          <button type="submit" className="btn btn-primary w-full rounded-full mt-2">
            REGISTER
          </button>
        </form>

        <div className="text-sm mt-4 text-center">
          Already have an account?{' '}
          <button onClick={() => navigate('/login')} className="link link-hover font-semibold">
            Login here
          </button>
        </div>
      </div>
    </div>
  );
}
