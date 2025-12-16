import { FaSun } from "react-icons/fa";

export default function Header() {
  return (
    <>
      <div className="max-w-full mx-5 flex text-center justify-end gap-2 px-5">
        <button className="border-2 px-3 rounded-md">
          <FaSun />
        </button>
        <button className="px-12 py-2 bg-red-900 text-white rounded-2xl">
          Login
        </button>
      </div>
      <div className="max-w-full flex justify-between bg-gray-900 mt-2 p-4">
        <h1 className="brand text-4xl text-white font-bold">KONTRA</h1>
        <input
          type="text"
          className="border md:w-md border-gray-50 placeholder:text-gray-100 px-3 rounded-xl"
          placeholder="Search ..."
        />
      </div>
    </>
  );
}
