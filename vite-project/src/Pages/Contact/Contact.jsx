import AnimatedSection from "../../components/AnimatedSection";

const Contact = () => {
  return (
    <>
      <AnimatedSection className="sticky top-0 z-1 h-[60vh]">
        <div
          className="relative w-full main-h-screen h-125 bg-cover bg-center pb-24"
          style={{
            backgroundImage: `url("https://framerusercontent.com/images/DavOSRpuxbuR1A0IkEQnbkK9pzA.jpg?scale-down-to=2048&width=5184&height=3456")`,
          }}
        >
          {/* overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* content */}
          <main className="relative z-10 flex">
            <div className="max-w-7xl mx-auto px-4 flex flex-col gap-10 justify-center h-125">
              <h1 className="text-7xl text-white text-wrap font-semibold max-w-xl w-full text-center mt-10">
                Contact
              </h1>
            </div>
          </main>
        </div>
      </AnimatedSection>

      {/* Main contant */}
      <AnimatedSection className="bg-white z-2 relative">
        <div className="flex flex-col justify-center items-center gap-15 mt-20 pb-30 p-5">
          <div className="flex flex-col justify-center items-center gap-3">
            <div className="flex items-center gap-3">
              <p className="pb-4.5 text-blue-700 text-xl">______</p>
              <h1 className="text-blue-700 text-xl">Contact us</h1>
            </div>
            <h1 className="text-5xl text-center">How to reach us</h1>
            <p className="text-black/70 max-w-[62ch] w-full text-center mt-5">
              Whether you have a specific project in mind or need guidance on
              where to start, our team is here to assist you.
            </p>
          </div>
          <div>
            <form className="bg-gray-400/20 p-8 flex flex-col gap-3 max-w-300 w-full rounded-xl ">
              <div className="flex flex-col md:flex-row gap-3">
                <input
                  className="bg-white max-w-70 w-full p-2 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 "
                  type="text"
                  placeholder="Your Name"
                />
                <input
                  className="bg-white max-w-70 w-full p-2 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500  "
                  type="email"
                  placeholder="Your Email"
                />
              </div>
              <textarea
                className="resize-y bg-white max-w-143 w-full p-2 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 "
                placeholder="How can we help!"
              />
              <button className="max-w-143 w-full bg-blue-700 text-white p-2 rounded-xl cursor-pointer hover:opacity-60 transition-all">
                Send your message
              </button>
            </form>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
};

export default Contact;
