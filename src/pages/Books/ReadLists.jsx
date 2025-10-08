import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../utility/addToDB";
import Readlist from "../../component/Book/Readlist";
import { ChevronDown } from "lucide-react";

const ReadList = () => {
  const data = useLoaderData();

  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState("");

  useEffect(() => {
    const storeBookData = getStoredBook() || [];
    const convertedId = storeBookData.map((id) => parseInt(id));
    const myReadList = data.filter((e) => convertedId.includes(e.bookId));
    setReadList(myReadList);
  }, [data]);

  const handleSort = (type) => {
    setSort(type);
    let sortedList = [...readList];
    if (type === "pages") {
      sortedList.sort((a, b) => b.totalPages - a.totalPages);
    } else if (type === "ratings") {
      sortedList.sort((a, b) => b.rating - a.rating);
    }
    setReadList(sortedList);
  };

  return (
    <div>
      <div>
        <h1 className="h-[80px] mt-4 pt-[20px] rounded-md bg-gray-300 text-2xl font-bold text-center">
          Books
        </h1>
      </div>
      {/* Sort by */}
      <div className="text-center mt-6">
        <div className="dropdown dropdown-hover">
          <div
            tabIndex={0}
            role="button"
            className="btn m-1 px-8 bg-green-500 text-white"
          >
            Sort by : {sort ? sort : ""}
            <div>
              <ChevronDown className="ml-4" size={20} />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <Link onClick={() => handleSort("pages")}>Pages</Link>
            </li>
            <li>
              <Link onClick={() => handleSort("ratings")}>Ratings </Link>
            </li>
          </ul>
        </div>
      </div>
      {/* tabs */}
      <div className="my-8">
        <Tabs>
          <TabList className="font-semibold">
            <Tab>Read Book List</Tab>
            <Tab>Wish List</Tab>
          </TabList>

          <TabPanel>
            <h2 className="font-bold mt-4 text-2xl">
              Book I read :{" "}
              <span className="text-green-500">({readList.length})</span>
            </h2>
            <div className="grid gap-4 mt-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
              {readList.map((book, i) => (
                <Readlist key={i} book={book} />
              ))}
            </div>
          </TabPanel>
          <TabPanel>
            <h2>Wish List</h2>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
};

export default ReadList;
