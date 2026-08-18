const Navbar = () => {
  return (
    <div className="p-2 h-full mt-2.5">
      <div className="p-2 w-10 h-10 rounded-full hover:bg-gray-700 cursor-pointer border-grey-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="30px"
          viewBox="150 -800 960 960"
          width="30px"
          fill="white"
        >
          <path d="M120-240v-66.67h720V-240H120Zm0-206.67v-66.66h720v66.66H120Zm0-206.66V-720h720v66.67H120Z" />
        </svg>
      </div>
    </div>
  );
};

export default Navbar;
