// Import navigation hook from React Router
import { useNavigate } from "react-router-dom";

// Import Supabase client for authentication actions
import { supabase } from "../lib/supabaseClient";

// Home component (shown after user logs in)
function Home() {
  // Hook used to redirect users between pages
  const navigate = useNavigate();

  // Function to log the user out
  const handleLogout = async () => {
    // Signs the user out from Supabase session
    await supabase.auth.signOut();

    // Redirects user back to login page after logout
    navigate("/login");
  };

  return (
    // Full page container (centers content vertically and horizontally)
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {/* Card container */}
      <div className=" p-8 rounded-2xl  text-center w-full sm:w-96">
        {/* Main heading */}
        <h1 className="text-2xl font-bold mb-2">Welcome to UnityAfri</h1>

        {/* Subtext message */}
        <p className="text-gray-600 mb-6">You are successfully logged in.</p>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

// Export component so it can be used in routes
export default Home;
