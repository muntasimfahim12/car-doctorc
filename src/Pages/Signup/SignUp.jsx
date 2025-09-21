import { useContext } from "react";
import signup from "../../../public/login.png";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProviders";

const SignUp = () => {

  const {createUser} = useContext(AuthContext);


  const handleSignup = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log(name, email, password);


    createUser(email, password)
    .then( result =>{
      const user = result.user;
      console.log(user)
    })
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-6xl">
        {/* Illustration */}
        <div className="flex items-center justify-center bg-white p-6">
          <img
            src={signup}
            alt="Sign Up Illustration"
            className="w-80 md:w-[420px]"
          />
        </div>

        {/* Sign Up Form */}
        <div className="flex items-center justify-center p-6">
          <div className="shadow-lg rounded-2xl p-8 w-full max-w-md border bg-white">
            <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
              Sign Up
            </h2>

            <form onSubmit={handleSignup}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="Your password"
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </div>

                <button className="w-full bg-red-500 hover:bg-red-600 transition text-white font-medium p-3 rounded-lg shadow-md">
                  Sign Up
                </button>

                <p className="text-center text-gray-500 mt-4">
                  Or Sign Up with
                </p>

                {/* Social Icons */}
                <div className="flex justify-center gap-6 mt-2">
                  <button className="w-10 h-10 flex items-center justify-center border rounded-full shadow hover:shadow-md transition">
                    <i className="fab fa-facebook-f text-blue-600"></i>
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center border rounded-full shadow hover:shadow-md transition">
                    <i className="fab fa-linkedin-in text-blue-500"></i>
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center border rounded-full shadow hover:shadow-md transition">
                    <i className="fab fa-google text-red-500"></i>
                  </button>
                </div>

                {/* Bottom Text */}

                <p className="text-center text-gray-600 text-sm mt-6">
                  Already have an account?{" "}
                  <Link
                    className="text-red-500 font-medium cursor-pointer hover:underline"
                    to="/login"
                  >
                    Login
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
