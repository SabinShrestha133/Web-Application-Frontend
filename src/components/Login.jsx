export default function Login() {

    return(
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-base-100 shadow-xl rounded-lg">
        <h2 className="text-2xl font-bold text-center text-primary">Login Now</h2>
        <form className="space-y-4">
          <div>
            <label className="label">
              <span className="label-text font-semibold">Username *</span>
            </label>
            <input
              type="text"
              placeholder="Enter your Username"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Password *</span>
            </label>
            <input
              type="password"
              placeholder="Enter your Password"
              className="input input-bordered w-full"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="label cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-sm mr-2" />
              <span className="label-text">Remember me</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary w-full rounded-full mt-2">
            LOGIN
          </button>
        </form>

        <div className="flex justify-between text-sm mt-4 text-primary">
          <a href="#" className="link link-hover">Don't have an account?</a>
          <a href="#" className="link link-hover">Forgot password?</a>
        </div>
      </div>
    </div>
  );
}

