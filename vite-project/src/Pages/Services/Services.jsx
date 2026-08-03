// React import not required with new JSX transform
import Cards from "./Cards";
import AnimatedSection from "../../components/AnimatedSection";

const items = [
  {
    img: "https://framerusercontent.com/images/Ks478GmT2s9Ewl2BhCGGJWDqdKo.jpg?scale-down-to=2048&width=4213&height=2809",

    title: "Market research",
    text: "Our research services provide valuable insights into market trends, customer behavior, and competitive landscapes.",
    button: "→",
  },
  {
    img: "https://framerusercontent.com/images/wnUzv0z9hQsQucujSeLpZ5hwOY.jpg?scale-down-to=2048&width=5425&height=3617",

    title: "Strategic planning",
    text: "Our strategic planning services help businesses define their vision, set objectives, and develop plans to achieve their goals.",
    button: "→",
  },
  {
    img: "https://framerusercontent.com/images/zTN763RqqgJAjH4qtwjuKBx3jt8.jpg?scale-down-to=1024&width=8037&height=5358",

    title: "Financial advisory",
    text: "From planning and budgeting to risk management, our financial advisory services help businesses optimize performance.",
    button: "→",
  },
  {
    img: "https://framerusercontent.com/images/b9nu1QU2Wt1DIx7CIs7pWoPmiVo.jpg?scale-down-to=1024&width=8063&height=5375",

    title: "Digital transition",
    text: "Our digital transition services help harness the power of technology to streamline and enhance customer experiences.",
    button: "→",
  },
  {
    img: "https://framerusercontent.com/images/lvtgMzxIp4NvrKLmKcQW2Kes4M.jpg?scale-down-to=2048&width=3684&height=5526",

    title: "Sustainability",
    text: "Our sustainability consulting services help businesses integrate environmental, social, and governance into their operations..",
    button: "→",
  },
  {
    img: "https://framerusercontent.com/images/oxuRg8FbESc0Cw7B8qGzTfvqJI.jpg?scale-down-to=1024&width=6000&height=4000",

    title: "Management",
    text: "Whether navigating mergers and acquisitions, implementing technologies, or restructuring, we help manage change.",
    button: "→",
  },
];

const Services = () => {
  return (
    <>
      <AnimatedSection className="sticky top-0 z-1 h-[60vh]">
        <div
          className="relative w-full main-h-screen h-125 bg-cover bg-center pb-24"
          style={{
            backgroundImage: `url("https://framerusercontent.com/images/a27czPfQpRbb7irqRTDpBX19pLw.jpg?scale-down-to=2048&width=5402&height=3602")`,
          }}
        >
          {/* overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* content */}
          <main className="relative z-10 flex">
            <div className="max-w-7xl mx-auto px-4 flex flex-col gap-10 justify-center h-125">
              <h1 className="text-7xl text-white text-wrap font-semibold max-w-xl w-full text-center mt-10">
                Services
              </h1>
            </div>
          </main>
        </div>
      </AnimatedSection>
      {/* Main containt */}
      <section className="bg-white z-2 relative">
        <AnimatedSection>
          <div className="justify-center items-center justify-self-center mt-25 p-5 ">
            <div className="flex items-center gap-3">
              <p className="pb-4.5 text-blue-500 text-2xl">______</p>
              <h1 className="text-blue-500 text-2xl">Our Services</h1>
            </div>
            <div className="flex flex-col justify-between items-end md:flex-row">
              <h1 className="text-5xl text-center md:text-start font-semibold max-w-[16ch] w-full text-wrap">
                We offer a wide range of services
              </h1>
              <p className=" max-w-[60ch] w-full text-gray-700 text-wrap text-center md:text-start">
                By combining our industry knowledge with cutting-edge tools and
                methodologies, we develop strategies that drive measurable
                results.
              </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-7xl justify-self-center mt-20">
              {items.map((items, index) => (
                <Cards key={index} {...items} />
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

export default Services;
