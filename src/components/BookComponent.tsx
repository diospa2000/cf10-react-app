import {UseBook} from "../hooks/UseBook.ts";

const BookComponent = () => {


    const {book,books , addBook, removeBook, toggleBook, setBook} = UseBook();


    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        addBook(book.title, book.author)
        setBook({
            id: "",
            title: "",
            author: "",
            isFinished: false})
    }

    return (

        <>

            <h1 className={"bg-blue-400 w-full text-center text-white z-50 p-3"}>My Book List</h1>

            <table className="table-fixed w-4/5 bg-green-400 mx-auto rounded-t-sm mt-6 border-separate border-spacing-y-2" >
                <thead>
                    <tr>
                        <th className="w-10 "></th>
                        <th className="text-left w-2/5 ">Book</th>
                        <th className="text-left w-2/5 ">Author</th>
                        <th className="w-10 "></th>
                    </tr>
                </thead>
                <tbody>
                {books.map(book => (
                    <tr key={book.id}
                        className={book.isFinished ? "line-through text-gray-500" : ""}
                    >
                            <td>
                                    <input
                                        className="ml-2 w-4 h-4"
                                        type="checkbox"
                                        checked={!book.isFinished}
                                        onChange={() => toggleBook(book.id)}
                                    />
                            </td>

                            <td className="wrap-break-word pr-2">
                                    {book.title}
                            </td>

                            <td className="wrap-break-word pr-2">
                                    {book.author}
                            </td>

                            <td>
                                <button className= "bg-red-500 text-xs border px-1 rounded"
                                        onClick={() => removeBook(book.id)}>
                                    X
                                </button>
                            </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <form  onSubmit={handleSubmit} className={"mx-auto"}>
                <div className=" w-4/5  bg-blue-300  mx-auto py-2 rounded-b-sm flex justify-between items-center">

                    <div className="w-2/5 ml-10">
                           <input
                               type="text"
                               name="title"
                               value={book?.title}
                               placeholder="Title"
                               className={"border rounded px-2 py-1  bg-white "}
                               required
                               onChange={(e) => {
                                   setBook(book => ({
                                       ...book,
                                       title: e.target.value
                                   }));
                               }}
                           />

                       </div>

                    <div className="w-2/5   flex justify-start">
                        <input
                            type="text"
                            name="author"
                            value={book?.author}
                            required
                            onChange={(e) => {
                                setBook(book => ({
                                    ...book,
                                    author: e.target.value
                                }));
                            }}
                            placeholder="author"
                            className={"border rounded px-2 py-1 bg-white  "}
                        />
                    </div>

                    <div className="w-10  flex justify-end items-center">
                        <button  className={"border text-white text-sm bg-green-500 rounded px-1  mr-7"} type="submit">+</button>
                    </div>
                </div>
            </form>

            <h1 className={"bg-blue-400 w-full text-center text-white p-3 fixed bottom-0 "}>Books in list: {books.length}</h1>

        </>

    )

}

export default BookComponent