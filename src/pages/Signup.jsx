import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Signup() {
  //stores the email entered by the user
  const [email, setEmail] = useState("");
  //prevent multiple clicks/dublicate requests
  const [loading, setLoading] = useState(false);
  //stores password entered by the user
  const [password, setPassword] = useState("");
  //stores use navigate variable
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  //Sign up with Google function
  const handleGoogleSignup = async () => {
    if (loading) return;
    setLoading(true);
    setError("");
    setMessage("");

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
      setLoading(false);
    }
  };
  //runs when the file is submitted
  const handleSignup = async (e) => {
    //prevents refresh of the page
    e.preventDefault();
    //stops multiple clicks
    setError("");
    setMessage("");
    if (loading) return;
    setLoading(true); //start loading state
    //sends email and password to supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    setLoading(false); //stop loading after request completes
    //if supabase returns error, then stop here
    if (error) {
      setError(error.message);
      return;
    }
    //if no error proceed and print success message
    setMessage("Account Created Successfully!");
    //alert("Account Created Successfully!");
    //view returned user data in browser console
    console.log(data);
    //redirect to Login after a successful signup
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full sm:w-96 md:w-[420px] bg-white p-6 sm:p-8 rounded-2xl shadow-md ">
        <h1 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 mb-6">
          Create Account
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
        {/*Sign up with google button*/}
        <button
          onClick={handleGoogleSignup}
          disabled={loading}
          className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition font-medium mb-4"
        >
          Continue with{" "}
          <span className="text-green-500 font-sembold">Google</span>
        </button>
        {/*Separator */}
        <div className="flex items-center my-4">
          <hr className="flex-1" />
          <span className="px-2 text-gray-500 text-sm">OR</span>
          <hr className="flex-1" />
        </div>
        {/*when submitted, run handleSignup*/}
        <form onSubmit={handleSignup} className="space-y-4">
          {/*email input */}
          <input
            type="email"
            placeholder="Email"
            //display current emai state
            value={email}
            //update email state whenever user types
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 text-sm sm:text-base border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {/*password input */}
          <input
            type="password"
            placeholder="Password"
            //display current password state
            value={password}
            //update password state whenever user types
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 text-sm sm:text-base border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {/*Clicking this button submits the form */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition text-sm sm:text-base font-medium"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
          {/* <Link to="/login" className="text-green-600 hover:underline">
            Login
          </Link> */}
        </form>
        <div className="mt-4 space-y-2 text-center text-sm">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="text-green-600 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Signup;
