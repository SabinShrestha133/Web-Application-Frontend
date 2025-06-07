export default function Register() {
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-base-100 shadow-xl rounded-lg">
        <h2 className="text-2xl font-bold text-center text-primary">Create Account</h2>
        <form className="space-y-4">

          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="label">
                <span className="label-text font-semibold">First Name *</span>
              </label>
              <input type="text" placeholder="First Name" className="input input-bordered w-full" />
            </div>
            <div className="w-1/2">
              <label className="label">
                <span className="label-text font-semibold">Last Name *</span>
              </label>
              <input type="text" placeholder="Last Name" className="input input-bordered w-full" />
            </div>
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Address *</span>
            </label>
            <select className="select select-bordered w-full">
              <option disabled selected>Select your address</option>
              <option>Kathmandu</option>
              <option>Lalitpur</option>
              <option>Bhaktapur</option>
              <option>Pokhara</option>
              <option>Butwal</option>
            </select>
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Phone Number *</span>
            </label>
            <input type="tel" placeholder="98XXXXXXXX" className="input input-bordered w-full" />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Email Address *</span>
            </label>
            <input type="email" placeholder="example@email.com" className="input input-bordered w-full" />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Password *</span>
            </label>
            <input type="password" placeholder="Enter your password" className="input input-bordered w-full" />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Confirm Password *</span>
            </label>
            <input type="password" placeholder="Confirm your password" className="input input-bordered w-full" />
          </div>

          <button type="submit" className="btn btn-primary w-full rounded-full mt-2">
            REGISTER
          </button>
        </form>

        <div className="text-sm mt-4 text-center">
          <span className="text-base-content">Already have an account? </span>
          <span className="text-primary font-medium hover:underline cursor-pointer">Login here</span>
        </div>
      </div>
    </div>
  );
 };
