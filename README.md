## Netlify Live Link:

https://boi-poka-book-by-azizul-hakim.netlify.app/

## Gighub Live Link:

https://github.com/azizulhakim6817/boi-poka-books-read-listed-routes-useEffect-loader-localStorage-sweetalert2-sort-tabs

### React and Vite Project ✈✈

1. React + Vite -. install
2. React router DOM setup
3. Theme color default --> add ----------------------------------->
4. index.css --> Theme color default and index.css--> add --------->
5. Navbar.jsx----> manu items variables declareded
6. Public folder ---> images-files aceess to src --->
7. API handling -> useEffect(() => {})----------------
8. use() ---> axios/fetch(")------------
9. LocalStore.getItem() / setItem() / removeItem()----------->
10. Sort + localStorage-> a,b,c,d --> 1,2,4,5 --> Dodown menu ----
11. Sweetalert2 -------------------------------->

### Responsive desing --------------------------------------->
1. daisyUI navbar px ---------------
<div className="px-4 md:px-14 navbar bg-base-100 shadow-sm">

className="hidden lg:flex items-center justify-center"

# 👉 1. React + Vite--------------------->

-> installs

# 2. Theme color default --> add ----------------------------------->

````js
 <body data-theme="dark">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

```
2. index.css --> Theme color default and index.css--> add --------->
```js
@import "tailwindcss";
@plugin "daisyui" {
  themes: light --default, dark --prefersdark, cupcake;
}
```

# 👉 2. React router DOM setup------------------------>

        1. route-root, component, layout, pages, utiliy, Errorpage,
           Navbar, Header, Outlet, Footer
        2. public: data, image

3. 👉 Routes-Root.jsx-App.jsx

```js
<div className="max-w-full">
  <div className="mx-8">
    <Navbar />
    <Header />
    <Outlet />
    <Footer />
  </div>
</div>
```

4. 👉 Navbar.jsx----> manu items variables declareded

```js
const Navbar = () => {
const links = (
<>
<li className="m-2">Home</li>
<li className="m-2">Books</li>
<li className="m-2">About</li>
</>
);
return (
<div className="navbar-center hidden lg:flex">
<ul className="menu menu-horizontal px-1">{links}</ul>
</div> )
```

# 👉 5. Public folder ---> iamages-files aceess to src --->

```js
👉 <img src="/images/book.ico" alt="Book Logo" />
```

✈ এখানে /public লিখতে হবে না — কারণ Vite /public ফোল্ডারকে root হিসেবে ধরে নেয়।
✈ কারণ /public ফোল্ডারের ফাইলগুলো build system এর অংশ না — এগুলো সরাসরি সার্ভ করা হয়।

# 👉 5. API handling -> useEffect(() => {})---------------->

```js
const [allBooks, setAllBooks] = useState();
console.log(allBooks);

useEffect(() => {
  fetch("data/booksData.json")
    .then((res) => res.json())
    .then((data) => {
      /* console.log(data); */
      setAllBooks(data);
    });
});

---> used--allBooks--------->
```

# 👉 6. use() ---> axios/fetch(")------------------------------------------>

1. 👉 Books.jsx----fetch("data/booksData.json").then((res) => res.json())

```js
 const booksProminse = fetch("data/booksData.json").then((res) => res.json());

  return (
    <div>
      <h1 className="my-6 text-center text-2xl font-bold">Books</h1>
      <Suspense fallback={<h1>Loading....</h1>}>
        <Book booksProminse={booksProminse} />
      </Suspense>
    </div>
  );
};
export default Books;
```

1. 👉 Books.jsx----fetch("data/booksData.json").then((res) => res.json())

```js
import { use } from "react";

const Book = ({ booksProminse }) => {
  const data = use(booksProminse);
  console.log(data);
  return (
    <div>
      <h1>Books sdaf</h1>
    </div>
  );
};
export default Book;
```

# 2. Routes--Routes.jsx-------- const data = useLoaderData()------------->

1. 👉 Routes--Routes.jsx -------------------------

```js
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        // loader: () => axios("data/booksData.json"),
        loader: () => fetch("data/booksData.json"),
        Component: Home,
      },
    ],
  },
]);
```

1. 👉 Books.jsx---- const data = useLoaderData()--------------

```js
const data = useLoaderData();
console.log(data);
```

# 7. 👉 LocalStore.getItem() / setItem() / removeItem()----------->

1. 👉 folder-> file-->utility->addToDB.js ----------------------->

```js
const getStoredBook = () => {
  const storedBookSTR = localStorage.getItem("readList");
  if (storedBookSTR) {
    const storedBookData = JSON.parse(storedBookSTR);
    return storedBookData;
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storeBookData = getStoredBook();

  if (storeBookData.includes(id)) {
    alert("Id already exists");
  } else {
    storeBookData.push(id);
    const data = JSON.stringify(storeBookData);
    localStorage.setItem("readList", data);
  }
};

export { addToStoredDB };
```

2. used and add Handler_function ---> <button> onClick()
   👉BookDetails.jsx -----add------

```js
// 👉 localStoreAge add --------------------
const BookDetails = (id) => {
  addToStoredDB(id);
};
```

👉 used <button>

```js
<button
  onClick={() => {
    BookDetails(id);
  }}
  className="btn px-6 mr-2 font-semibold border-1 border-black"
>
  Mar As Read
</button>
```

# 7.1 Browser --> LocalStrore() from data aceess --> getItem("key")----->

1. stap: Route.jsx----------------->

```js
 {
path: "/read-ist",
loader: () => fetch("data/booksData.json"),
Component: ReadList,
},

```

2. stap: ReadList.jsx ---> aceess --> getItem("key")----->

```js
const ReadList = () => {
  const data = useLoaderData();
  const [readList, setReadList] = useState([]);

  useEffect(() => {
    const storeBookData = getStoredBook();
    const convertedId = storeBookData.map((id) => parseInt(id));
    const myReadList = data.filter((e) => convertedId.includes(e.bookId));
    setReadList(myReadList);
  }, []);
  return (
```

# 8. Sort + localStorage-> a,b,c,d --> 1,2,4,5 --> Dodown menu ---------------->

```js
import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../utility/addToDB";
import Readlist from "../../component/Book/Readlist";
import { ChevronDown } from "lucide-react";

const ReadList = () => {
  const data = useLoaderData();
  //sort-4
  const [readList, setReadList] = useState([]);
  //sort-1
  const [sort, setSort] = useState("");

  useEffect(() => {
    const storeBookData = getStoredBook();
    const convertedId = storeBookData.map((id) => parseInt(id));
    const myReadList = data.filter((e) => convertedId.includes(e.bookId));
    setReadList(myReadList);
  }, []);

  //sort-3
  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortByPages = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortByPages);
    }
    if (type === "ratings") {
      const sortByRatings = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortByRatings);
    }
  };

  return (
    <div>
      <div>
        <h1 className="h-[80px] mt-4 pt-[20px] rounded-md bg-gray-300 text-2xl font-bold text-center">
          Books
        </h1>
      </div>
      {/* Sort by ---sort-2 */}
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
```

# 9. Sweetalert2 --------------------------------

```js
import Swal from "sweetalert2";
const Swal = require("sweetalert2");

// Handler ---> Sweetalert------------
const handleSweetalert = () => {
  Swal.fire({
    title: "Good job!",
    text: "You clicked the button!",
    icon: "success",
  });
};
```

```

```
````
