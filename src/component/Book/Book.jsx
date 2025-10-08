import { Link } from "react-router";
import Swal from "sweetalert2";

const Book = ({ singleBook }) => {
  const {
    author,
    bookId,
    bookName,
    category,
    image,
    publisher,
    rating,
    tags,
    yearOfPublishing,
  } = singleBook;

  // Sweetalert------------
  const handleSweetalert = () => {
    let timerInterval;
    Swal.fire({
      title: "Databse Save to Auto close alert!",
      html: "Save Data <b></b> milliseconds.",
      timer: 2000,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
        const timer = Swal.getPopup().querySelector("b");
        timerInterval = setInterval(() => {
          timer.textContent = `${Swal.getTimerLeft()}`;
        }, 100);
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
    }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
        console.log("I was closed by the timer");
      }
    });
  };

  return (
    <>
      <Link onClick={handleSweetalert} to={`/book-details/${bookId}`}>
        <div className="py-4 text-center shadow-md rounded-md bg-gray-50 border-2 border-gray-300  ">
          {/* img */}
          <figure>
            <img
              className="h-50 p-4 mx-auto bg-gray-300 rounded-md object-cover"
              src={image}
              alt="Shoes"
            />
          </figure>
          {/* Tags */}
          <div className="px-2 mt-2 text-[14px] ">
            <div className="gap-16 flex justify-center items-center text-gray-600 ">
              {tags.map((item, i) => (
                <div key={i}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
            {/* boook-name */}
            <h2 className="text-xl font-bold my-1 text-black">
              {bookName.slice(0, 25)}
              <div className="ml-2  dark:text-black badge badge-secondary">
                {yearOfPublishing}
              </div>
            </h2>
            <h1 className="text-[16px] text-black font-semibold my-1">
              By : {author}
            </h1>

            <p className="mb-2 text-black">
              <span className="font-semibold text-black">Book By :</span>{" "}
              {publisher}
            </p>
            <div className=" w-48 mx-auto my-2 border-gray-400 border-dashed border-b-1"></div>
            <div className=" flex justify-center gap-2 ">
              <div className="font-semibold text-black">{category} : </div>
              {/* rating */}
              <div className="flex justify-center items-center gap-1 font-semibold">
                <p>{rating}</p>
                <div className="rating rating-xs">
                  <input
                    type="radio"
                    name="rating-2"
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="1 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="2 star"
                    defaultChecked
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="3 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="4 star"
                  />
                  <input
                    type="radio"
                    name="rating-2"
                    className="mask mask-star-2 bg-orange-400"
                    aria-label="5 star"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default Book;
