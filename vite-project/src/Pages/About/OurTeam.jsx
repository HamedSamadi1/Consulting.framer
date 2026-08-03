import OurTeamCards from "./OurTeamCards";
const items = [
  {
    img: "https://framerusercontent.com/images/vZW3QExeafY8ogiiWnlsg3Z00.jpg?scale-down-to=1024&width=4000&height=6000",
    name: "John Smith",
    possition: "Co-founder",
  },
  {
    img: "https://framerusercontent.com/images/TafH6sTE13pbcFSdhLNxqh6KeXs.jpg?scale-down-to=1024&width=4230&height=6345",
    name: "David Martinez",
    possition: "Senior director",
  },
  {
    img: "https://framerusercontent.com/images/ImUfonalQMOKWjsL2OcxwGINE.jpg?scale-down-to=512&width=5081&height=3387",
    name: "Mark Rodriguez",
    possition: "Marketing expert",
  },
  {
    img: "https://framerusercontent.com/images/DdCM3KYV85ewHU6J3QjwhM8Uc.jpg?scale-down-to=512&width=5760&height=3840",
    name: "Alex Wilson",
    possition: "Project manager",
  },
  {
    img: "https://framerusercontent.com/images/wEGJDX3FOPrd8O1W1oAwcHOYNQ.jpg?scale-down-to=512&width=6720&height=4480",
    name: "Ryan Johnson",
    possition: "Sales manager",
  },
  {
    img: "https://framerusercontent.com/images/oxuRg8FbESc0Cw7B8qGzTfvqJI.jpg?scale-down-to=512&width=6000&height=4000",
    name: "Michael Lewis",
    possition: "Industry expert",
  },
];
const OurTeam = () => {
  return (
    <div className="flex flex-col justify-center items-center max-w-7xl w-full justify-self-center p-5 mt-20">
      <div className="flex flex-col justify-center items-center gap-5">
        <div className="flex items-center gap-3">
          <p className="pb-4.5 text-blue-700 text-xl">______</p>
          <h1 className="text-blue-700 text-xl">Our team</h1>
        </div>
        <h1 className="text-5xl text-center">Meet our team of experts</h1>
        <p className="text-black/70 max-w-[62ch] w-full text-center">
          Our greatest asset is our team of dedicated consultants, who bring a
          wealth of expertise and passion to every project.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((items, index) => (
          <OurTeamCards key={index} {...items} />
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
