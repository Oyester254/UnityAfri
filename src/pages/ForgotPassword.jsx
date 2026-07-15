import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link } from "react-router-dom";
function ForgotPassword() {
  //store email typed by the user
  const [email, setEmail] = useState("");
  //prevent multiple clicks/dublicate requests
  const [loading, setLoading] = useState(false);
  //store error message
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  //runs when user submits the form
  const handleReset = async (e) => {
    e.preventDefault(); //stops page refresh
    setError(""); //clear error
    setMessage("");
    //if already sending request, do nothing
    if (loading) return;
    setLoading(true); // start Loading state
    //send password reset email via supabase
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      //after user clicks email Link, they land here
      redirectTo: `${window.location.origin}/update-password`,
    });
    setLoading(false); //stop loading after request completes
    //if supabase returns an error, show it
    if (error) {
      setError(error.message);
      return;
    }
    //success message to user
    setMessage("Password reset link sent to your email");

    //alert("Password reset link sent to your email");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full sm:w-96 md:w-[420px] bg-white p-6 sm:p-8 rounded-2xl shadow-md">
        <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 mb-6">
          Reset Password
        </h2>
        {/*Error Message */}
        {error && (
          <div className="text-red-700 px-4 py-2 rounded-lg text-sm mb-3">
            {error}
          </div>
        )}
        {/*Success Message */}
        {message && (
          <div className="text-green-700 px-4 py-2 rounded-lg text-sm mb-3">
            {message}
          </div>
        )}
        {/*form triggers handleReset on submit */}
        <form onSubmit={handleReset} className="space-y-4 ">
          {/*email input field */}
          <input
            type="email"
            placeholder="Enter email"
            value={email} //controlled input (state-driven)
            onChange={(e) => setEmail(e.target.value)} //update state on typing
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {/*Show loading text when request is running */}
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
          {/*back link */}
          <p className="text-center text-sm">
            Remember your password? {""}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
export default ForgotPassword;
