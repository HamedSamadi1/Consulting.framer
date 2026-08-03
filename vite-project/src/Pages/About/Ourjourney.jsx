const Ourjourney = () => {
  return (
    <>
      <main className="flex max-w-7xl w-full p-5 justify-self-center pt-30">
        <div className="flex flex-col md:flex-row text-wrap w-full justify-center items-center gap-10">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <p className="pb-4.5 text-blue-600 font-semibold">______</p>
              <h1 className="text-blue-600 font-semibold">Our Journey</h1>
            </div>

            <h1 className="font-semibold text-5xl max-w-[27ch] w-full">
              It started with a simple but powerful idea
            </h1>
            <p className="text-gray-600 max-w-[60ch] w-full">
              Over the years, we have grown from a small team of consultants to
              a leading consulting firm, proudly serving clients across various
              industries and geographies.
            </p>
            <img
              className="w-20"
              src="https://framerusercontent.com/images/nGV5UQFn8Nc7T6X3TWaFGJGPMVY.png?scale-down-to=512&width=601&height=176"
              alt="sign"
            />
          </div>
          <div className="h-135 max-w-130 w-full overflow-hidden rounded-xl">
            <img
              className="object-cover w-full h-full"
              src="https://framerusercontent.com/images/lpp3qq3LM4IyYaw0s8v4V8FarzY.jpg?scale-down-to=1024&width=3565&height=5347"
              alt=""
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default Ourjourney;
