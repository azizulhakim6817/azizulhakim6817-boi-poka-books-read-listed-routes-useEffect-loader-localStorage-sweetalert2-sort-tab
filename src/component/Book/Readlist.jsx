import { Link } from "react-router";

const Readlist = ({ book }) => {
  const {
    author,
    bookId,
    bookName,
    category,
    image,
    publisher,
    rating,totalPages,
    yearOfPublishing,
  } = book;

  return (
    <>
      <div className=" w-full  border-gray-400  border-b-1"></div>
      <div className="flex flex-col  lg:flex-row   lg:gap-4 my-2 md:my-4 ">
        {/* Image */}
        <div className="flex-shrink-0">
          <figure className="bg-gray-300 dark:bg-gray-500 rounded-md">
            <img
              className="h-30 md:h-57 md:w-40 p-4 mx-auto object-cover rounded"
              src={image}
              alt={bookName}
            />
          </figure>
        </div>

        {/* Book name */}
        <div className=" mt-4 md:px-4">
          <h2 className="text-lg md:text-2xl font-bold text-black flex items-center justify-between">
            {bookName.length > 25 ? bookName.slice(0, 25) + "..." : bookName}
            <span className="ml-2 badge badge-secondary">
              {yearOfPublishing}
            </span>
          </h2>

          <p className="text-sm md:text-base font-semibold my-1">
            By: {author}
          </p>
          <p className="text-sm md:text-base font-semibold my-1">
            Category: {category}
          </p>
          <p className="text-sm md:text-base my-1">
            Publisher: <span className="font-semibold">{publisher}</span>
          </p>
          <p className="text-sm md:text-base my-1">
            Total Pages: <span className="font-semibold">{totalPages}</span>
          </p>

          <div className="my-1 flex items-center gap-2 text-sm">
            <span className="text-gray-500">Rating:</span>
            <div className="flex items-center gap-1">
              <p className="font-semibold">{rating}</p>
              <div className="rating rating-xs">
                <input
                  type="radio"
                  name={`rating-${bookId}`}
                  className="mask mask-star-2 bg-orange-400"
                />
                <input
                  type="radio"
                  name={`rating-${bookId}`}
                  className="mask mask-star-2 bg-orange-400"
                  defaultChecked
                />
                <input
                  type="radio"
                  name={`rating-${bookId}`}
                  className="mask mask-star-2 bg-orange-400"
                />
                <input
                  type="radio"
                  name={`rating-${bookId}`}
                  className="mask mask-star-2 bg-orange-400"
                />
                <input
                  type="radio"
                  name={`rating-${bookId}`}
                  className="mask mask-star-2 bg-orange-400"
                />
              </div>
            </div>
          </div>

          <div className="mt-2 flex gap-2">
            <Link
              to={`/book-details/${bookId}`}
              className="btn btn-sm px-4 font-bold border text-green-500"
            >
              Read more
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Readlist;
