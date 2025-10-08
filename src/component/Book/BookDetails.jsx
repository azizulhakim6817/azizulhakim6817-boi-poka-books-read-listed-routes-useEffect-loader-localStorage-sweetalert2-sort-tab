import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../utility/addToDB";

const BookDetails = () => {
  const { id } = useParams();
  const booksId = parseInt(id);
  const data = useLoaderData();

  const singleData = data.find((e) => e.bookId === booksId);

  if (!singleData) return <p>Book not found!</p>;

  const {
    author,
    bookId,
    bookName,
    category,
    image,
    publisher,
    rating,
    review,
    tags,
    totalPages,
    yearOfPublishing,
  } = singleData;

  // ✅ Proper function name
  const handleAddToRead = (id) => {
    addToStoredDB(id);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 my-4 md:my-10 mx-4 md:mx-10">
      <div>
        <figure className="bg-gray-300 dark:bg-gray-500 rounded-xs">
          <img
            className="h-60 md:h-162 p-3 md:p-20 mx-auto object-cover"
            src={image}
            alt={bookName}
          />
        </figure>
      </div>

      <div className="md:px-15">
        <h2 className="text-xl md:text-3xl font-bold text-black flex items-center">
          {bookName.slice(0, 25)}
          <span className="ml-2 badge badge-secondary">{yearOfPublishing}</span>
        </h2>

        <h1 className="text-[16px] md:text-xl font-semibold text-black my-1">
          By : {author}
        </h1>

        <div className="border-b border-gray-400 my-2" />
        <p className="font-semibold text-black">{category}</p>

        <p className="mb-2 text-black">
          <span className="font-semibold">Publisher: </span>
          {publisher}
        </p>

        <p className="mb-2 text-black">
          <span className="font-semibold">Review: </span>
          {review}
        </p>

        <div className="my-4 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-black">Tags:</span>
          {tags.map((t, i) => (
            <p
              key={i}
              className="px-4 py-1 font-bold text-green-600 bg-gray-100 rounded-full"
            >
              {t}
            </p>
          ))}
        </div>

        <p className="my-1 text-sm">
          <span className="font-semibold">Total Pages:</span> {totalPages}
        </p>

        <p className="my-1 text-sm">
          <span className="font-semibold">Rating:</span> {rating}
        </p>

        <div className="my-2">
          <button
            onClick={() => handleAddToRead(bookId)}
            className="btn px-6 mr-2 font-semibold border border-black"
          >
            Mark As Read
          </button>
          <button className="btn px-6 btn-info font-semibold">Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
