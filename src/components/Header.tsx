import react_img from "../assets/react-core-concepts.png";
import "../css/Header.css";

export default function Header() {
  const reactImg = react_img;
  return (
    <>
      <div className="flex flex-col w-full items-center p-4">
        <img src={reactImg} className="w-[10rem] h-[5rem] object-cover" />
        <h1 className="header-h1 mt-10 font-bold text-violet-300 text-4xl font-sans ">
          React Essentials
        </h1>
        <p className="text-[1.25rem] text-[#8964b0] font-sans">
          4 fundemental concepts every React developer must understand
        </p>
      </div>
    </>
  );
}
