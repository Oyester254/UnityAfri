import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  //stores email entered by user
  const [email, setEmail] = useState("");
  //stores password entered by the user
  const [password, setPassword] = useState("");
  //runs when login form is submited
  //prevent multiple clicks/dublicate requests
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  //sign in with google fuction
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/home`,
        queryParams: {
          prompt: "select_account",
        },
      },
    });
    if (error) {
      setError(error.message);
    }
  };
  const handleLogin = async (e) => {
    //prevent page refresh
    e.preventDefault();
    setError("");
    setMessage("");
    //if already sending request, do nothing
    if (loading) return;
    setLoading(true); //start loading state
    //asks supabase to verify email and password
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false); //stop loading after request completes
    //stops if login fails
    if (error) {
      setError(error.message);
      // alert(error.message);
      return;
    }
    setMessage("Logged in Successfully!");
    navigate("/home");

    //login successful
    //alert("Logged in!");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full sm:w-96 md:w-[420px] bg-white p-6 sm:p-8 rounded-2xl shadow-md">
        <h1 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 mb-6">
          Login
        </h1>
        {/*Error message */}
        {error && (
          <div className="text-red-700 px-4 py-2 rounded-lg text-sm mb-3">
            {error}
          </div>
        )}
        {/*Success message */}
        {message && (
          <div className="text-green-700 px-4 py-2 rounded-lg text-sm mb-3">
            {message}
          </div>
        )}
        {/*Sign in with google button*/}
        <button
          onClick={handleGoogleLogin}
          className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition font-medium mb-4"
        >
          Continue with <span className="text-blue-700">Google</span>
        </button>
        {/*Separator */}
        <div className="flex items-center my-4">
          <hr className="flex-1" />
          <span className="px-2 text-gray-500 text-sm">OR</span>
          <hr className="flex-1" />
        </div>

        {/*run handleLogin when for is submitted */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/*Email Input */}
          <input
            type="email"
            placeholder="Email"
            //show current email state
            value={email}
            //update email state on typing
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 text-sm sm:text-base border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {/*Password Input */}

          <input
            type="password"
            placeholder="Password"
            //show current password state
            value={password}
            //updste password state on typing
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 text-sm sm:text-base border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {/*Submit login form */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base font-medium"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="mt-4 space-y-2 text-center text-sm">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">
            Forgot password?
          </Link>
          <p>
            Don’t have an account?{" "}
            <Link to="/" className="text-green-600 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Login;
