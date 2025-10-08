import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-9xl font-extrabold text-primary">404</h1>
          <h2 className="text-4xl font-bold mt-4 text-gray-700">
            Page Not Found
          </h2>
          <p className="py-6 text-gray-500">
            Oops! The page you’re looking for doesn’t exist or has been moved.
          </p>
          <Link to="/" className="btn btn-primary btn-wide">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
