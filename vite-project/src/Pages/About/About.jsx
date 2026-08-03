import Ourjourney from "./Ourjourney";
import OurValues from "./OurValues";
import MiniSection from "./MiniSection";
import OurTeam from "./OurTeam";
import AnimatedSection from "../../components/AnimatedSection";

const About = () => {
  return (
    <div>
      <AnimatedSection className="sticky top-0 z-1 h-[60vh]">
        <div
          className="relative w-full main-h-screen h-125 bg-cover bg-center pb-24"
          style={{
            backgroundImage: `url("https://framerusercontent.com/images/DSvyYwtmoyTg7p6yuwLQ5eY5XY.jpg?scale-down-to=2048&width=4880&height=3160")`,
          }}
        >
          {/* overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* content */}
          <main className="relative z-10 flex">
            <div className="max-w-7xl mx-auto px-4 flex flex-col gap-10 justify-center h-125">
              <h1 className="text-7xl text-white text-wrap font-semibold max-w-xl w-full text-center mt-10">
                About Us
              </h1>
            </div>
          </main>
        </div>
      </AnimatedSection>
      <section className="bg-white z-2 relative">
        <AnimatedSection>
          <Ourjourney />
        </AnimatedSection>

        <AnimatedSection>
          <OurValues />
        </AnimatedSection>

        <AnimatedSection>
          <MiniSection />
        </AnimatedSection>

        <AnimatedSection>
          <OurTeam />
        </AnimatedSection>
      </section>
    </div>
  );
};

export default About;
