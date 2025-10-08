import { Link } from "react-router";

const Banner = () => {
  return (
    <>
      <div className="my-10 py-10 bg-gray-200 dark:bg-gray-800 grid gap-8 grid-cols-1 md:grid-cols-2 justify-between items-center rounded-md">
        <div className="  md:ml-8 lg:ml-30 text-center md:text-start">
          <h1 className="mb-8 md:mb-4 text-4xl lg:text-4xl font-bold text-black">
            Books to freshen up your bookshelf
          </h1>
          <Link to="/read-list" className="btn bg-[#23BE0A] text-4 font-bold text-white">
            View The List
          </Link>
        </div>
        <div>
          <img
            className=" h-80 object-center mx-auto "
            src="/images/banner.png"
            alt=""
          />
        </div>
      </div>
    </>
  );
};

export default Banner;
