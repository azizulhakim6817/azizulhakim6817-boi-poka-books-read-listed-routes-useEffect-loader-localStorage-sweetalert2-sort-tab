import Book from "../../component/Book/Book";

const Books = ({ data }) => {
  return (
    <div>
      <h1 className="my-2 text-center text-2xl font-bold">
        Books: <span className="text-green-600">({data.length})</span>
      </h1>
      <div className=" w-48 mx-auto border-green-400 border-dashed border-b-2"></div>
      <div className="my-12 gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {data?.map((singleBook, i) => (
          <Book key={i} singleBook={singleBook} />
        ))}
      </div>
    </div>
  );
};

export default Books;
