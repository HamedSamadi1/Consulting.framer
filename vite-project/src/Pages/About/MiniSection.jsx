const MiniSection = () => {
  const stats = [
    { number: "20", title: "Years of activity" },
    { number: "10K", title: "Happy customers" },
    { number: "5", title: "Awards won" },
    { number: "87", title: "Employees" },
  ];

  return (
    <section
      className="relative w-full bg-cover bg-center py-12 md:py-0 md:h-80"
      style={{
        backgroundImage:
          "url(https://framerusercontent.com/images/JynRbUndQb11UVKa6BB6DVkmMb0.jpg?scale-down-to=512&width=6016&height=4000)",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-10 px-30 md:flex-row md:justify-between md:gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center text-white"
            >
              <h2 className="text-5xl font-semibold md:text-7xl">
                {item.number}
              </h2>

              <p className="mt-3 text-sm text-white/70 md:text-base">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MiniSection;
