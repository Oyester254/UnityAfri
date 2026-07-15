import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useNavigate, Link } from "react-router-dom";
function UpdatePassword() {
  //stores new password entered by user
  const [password, setPassword] = useState("");
  //prevents multiple submissions
  const [loading, setLoading] = useState(false);
  // store error message
  const [error, setError] = useState("");
  //store success message
  const [message, setMessage] = useState("");
  //used to redirect user after success
  const navigate = useNavigate();
  //runs when form is submitted
  const handleUpdate = async (e) => {
    e.preventDefault(); //stops page refresh
    setError(""); //clear/reset error and success message
    setMessage("");
    if (loading) return;
    setLoading(true); //start Loading
    //update user password in supabase auth system
    const { error } = await supabase.auth.updateUser({
      password, //new password input
    });
    setLoading(false); //stop loading
    //if error happens show message
    if (error) {
      setError(error.message);
      //alert(error.message);
      return;
    }
    //successs message
    setMessage("Password Updated Successfully!");
    //alert("Password Updated Successfully!");
    navigate("/login");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {/*update card starts here */}
      <div className="w-full sm:w-96 md:w-[420px] bg-white p-6 sm:p-8 rounded-2xl shadow-md">
        {/* form triggers password update */}
        <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 mb-6">
          Set New Password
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
        <form onSubmit={handleUpdate} className="space-y-4">
          {/* password input */}
          <input
            type="password"
            placeholder="New Password"
            value={password} // controlled input
            onChange={(e) => setPassword(e.target.value)} //update state
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {/*submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-medium"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
          {/*Back link */}
          <p className="text-center text-sm">
            Back to
            <Link to="/login" className="text-green-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
export default UpdatePassword;
