import { CORE_CONCEPTS } from "../assets/data/data";
import type { CORE_CONCEPTS_TYPE } from "../assets/data/data";
const CoreComponent = ({ image, title, description }: CORE_CONCEPTS_TYPE) => {
  return (
    <div className="p-[2rem] mb-[0.5rem] text-[0.9rem] flex flex-col items-center rounded-[6px] bg-[#140524] shadow-[rgba(0, 0, 0, 0.4)]">
      <div className="w-[10rem] flex flex-col items-center text-center">
        <img src={image} className="h-[4rem] w-[6rem] object-cover" />
        <p>{title}</p>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default function Main() {
  return (
    <div className="w-[90%] mx-auto flex flex-col items-center">
      <h2 className="w-[56rem] text-center font-sans text-[#a18aba] bg-[#140524] shadow-[rgba(0, 0, 0, 0.4)]">
        Core Concepts
      </h2>
      <div className="flex flex-row justify-center">
        {CORE_CONCEPTS.map((data: CORE_CONCEPTS_TYPE, idx) => (
          <CoreComponent key={idx} {...data} />
        ))}
      </div>
    </div>
  );
}
