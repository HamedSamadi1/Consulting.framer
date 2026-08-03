import BlogCards from "../Home/BlogCards";
import { GoArrowRight } from "react-icons/go";
import AnimatedSection from "../../components/AnimatedSection";
const items = [
  {
    img: "https://framerusercontent.com/images/qklsR65YylztpJZUzOpPagyXoI.jpg?scale-down-to=1024",
    date: "Apr 8, 2022",
    icon: <GoArrowRight />,
    title: "The power of strategic planning: a roadmap to success",
  },

  {
    img: "https://framerusercontent.com/images/vyet712c80Y4J9fhSnep20f2mlU.jpg?scale-down-to=2048",
    date: "Mar 15, 2022",
    icon: <GoArrowRight />,
    title: "The importance of good leadership in a growing business",
  },

  {
    img: "https://framerusercontent.com/images/XOgTNGhNhIIdGFoazkqqnG9QmE.jpg?scale-down-to=2048",
    date: "Feb 28, 2022",
    icon: <GoArrowRight />,
    title: "Unlocking growth: strategies for scaling your business",
  },
  {
    img: "https://framerusercontent.com/images/HszGAdYKGAdD7D69IHt6f8U2Ze0.jpg?scale-down-to=1024",
    date: "Feb 6, 2022",
    icon: <GoArrowRight />,
    title: "Navigating change: strategies for successful changes",
  },
  {
    img: "https://framerusercontent.com/images/kS0nBwB7pKnWC3vlQzLBRwPVKYA.jpg?scale-down-to=1024",
    date: "Jan 12, 2022",
    icon: <GoArrowRight />,
    title: "Creating a culture of consistent learning and growth",
  },
  {
    img: "https://framerusercontent.com/images/Y3aZVa1oVzBWsYBr9S3TlROMM.jpg?scale-down-to=1024",
    date: "Jan 12, 2022",
    icon: <GoArrowRight />,
    title: "The role of technology in crafting customer experience",
  },
];

const Blog = () => {
  return (
    <>
      <AnimatedSection className="sticky top-0 z-1 h-[60vh]">
        <div
          className="relative w-full main-h-screen h-125 bg-cover bg-center pb-24"
          style={{
            backgroundImage: `url("https://framerusercontent.com/images/Qf2UnvS4bB9CPog6bu1Dx7Lp1rs.jpg?scale-down-to=2048&width=5472&height=3648")`,
          }}
        >
          {/* overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* content */}
          <main className="relative z-10 flex">
            <div className="max-w-7xl mx-auto px-4 flex flex-col gap-10 justify-center h-125">
              <h1 className="text-7xl text-white text-wrap font-semibold max-w-xl w-full text-center mt-10">
                Blog posts
              </h1>
            </div>
          </main>
        </div>
      </AnimatedSection>
      {/* Main containt */}
      <AnimatedSection className="bg-white z-2 relative">
        <div className="max-w-7xl justify-center items-center justify-self-center p-5">
          <div className="flex items-center gap-3">
            <p className="pb-4.5 text-blue-700 text-xl">______</p>
            <h1 className="text-blue-700 text-xl">Our Blog</h1>
          </div>
          <div className=" flex flex-col md:flex-row justify-between items-end mt-5 gap-8">
            <h1 className="text-5xl max-w-[15ch] w-full">
              Explore insights and stay ahead
            </h1>
            <p className=" max-w-[60ch] w-full text-gray-700">
              Our blog features insights from our team of consultants, who share
              their best practices on a wide range of topics.
            </p>
          </div>
          {/* Cards section */}
          <div className="grid grid-cols-1  md:grid-cols-3 gap-5 mt-20">
            {items.map((items, index) => (
              <BlogCards key={index} {...items} />
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
};

export default Blog;
