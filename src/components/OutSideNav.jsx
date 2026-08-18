const OutSideNav = () => {
  return (
    <div className="mt-16 bg-black">
      <div calssName="">
        <button className="rounded-lg p-2  hover:bg-gray-700 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="30px"
            width="54px"
            viewBox="0 -960 960 960"
            fill="white"
          >
            <path d="M226.67-186.67h140v-246.66h226.66v246.66h140v-380L480-756.67l-253.33 190v380ZM160-120v-480l320-240 320 240v480H526.67v-246.67h-93.34V-120H160Zm320-352Z" />
          </svg>
          <p className="text-[10px] font-semibold text-gray-300 ">Home</p>
        </button>
      </div>
      <div calssName="p-2 m-2">
        <button className="rounded-lg p-2  hover:bg-gray-700 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="30px"
            width="54px"
            viewBox="0 0 640 640"
            fill="white"
          >
            <path d="M512.1 116.3C486.7 68.5 426.9 50.2 378.6 75.3L166.9 186.5C118.6 211.7 100.1 270.8 125.5 318.6C142.6 350.7 175.2 369.5 209.4 370.8L169.7 391.7C121.4 416.8 102.8 476 128.2 523.8C153.6 571.6 213.4 589.9 261.7 564.8L473.5 453.5C521.8 428.3 540.3 369.2 514.9 321.4C497.8 289.3 465.2 270.5 431 269.2L470.7 248.3C519 223.2 537.5 164 512.1 116.3zM392.5 320.3L264.3 399L264.3 241.1L392.5 320.2z" />
          </svg>
          <p className="text-[10px] font-semibold text-gray-300 ">Shorts</p>
        </button>
      </div>
      <div calssName="p-2 m-2">
        <button className="rounded-lg p-2  hover:bg-gray-700 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="30px"
            viewBox="0 -960 1080 1080"
            width="54px"
            fill="white"
          >
            <path d="M146.67-80q-27 0-46.84-19.83Q80-119.67 80-146.67v-426.66q0-27 19.83-46.84Q119.67-640 146.67-640h666.66q27 0 46.84 19.83Q880-600.33 880-573.33v426.66q0 27-19.83 46.84Q840.33-80 813.33-80H146.67Zm0-66.67h666.66v-426.66H146.67v426.66Zm258-60.66L632-360 404.67-512v304.67Zm-252-486V-760h654.66v66.67H152.67Zm127.33-120V-880h400v66.67H280ZM146.67-146.67v-426.66 426.66Z" />
          </svg>
          <p className="text-[10px] text-gray-300 ">subscription</p>
        </button>
      </div>
      <div calssName="p-2 m-2">
        <button className="rounded-lg p-2  hover:bg-gray-700 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="30px"
            viewBox="80 -900 950 900"
            width="54px"
            fill="white"
          >
            <path d="M226-262q59-42.33 121.33-65.5 62.34-23.17 132.67-23.17 70.33 0 133 23.17T734.67-262q41-49.67 59.83-103.67T813.33-480q0-141-96.16-237.17Q621-813.33 480-813.33t-237.17 96.16Q146.67-621 146.67-480q0 60.33 19.16 114.33Q185-311.67 226-262Zm155.83-224.5Q342-526.33 342-584.67q0-58.33 39.83-98.16 39.84-39.84 98.17-39.84t98.17 39.84Q618-643 618-584.67q0 58.34-39.83 98.17-39.84 39.83-98.17 39.83t-98.17-39.83ZM480-80q-82.33 0-155.33-31.5-73-31.5-127.34-85.83Q143-251.67 111.5-324.67T80-480q0-83 31.5-155.67 31.5-72.66 85.83-127Q251.67-817 324.67-848.5T480-880q83 0 155.67 31.5 72.66 31.5 127 85.83 54.33 54.34 85.83 127Q880-563 880-480q0 82.33-31.5 155.33-31.5 73-85.83 127.34-54.34 54.33-127 85.83Q563-80 480-80Zm105-82.5q50.67-15.83 97.67-52.17-47-33.66-98-51.5Q533.67-284 480-284t-104.67 17.83q-51 17.84-98 51.5 47 36.34 97.67 52.17 50.67 15.83 105 15.83t105-15.83Zm-53.67-370.83q20-20 20-51.34 0-31.33-20-51.33T480-656q-31.33 0-51.33 20t-20 51.33q0 31.34 20 51.34 20 20 51.33 20t51.33-20ZM480-584.67Zm0 369.34Z" />
          </svg>
          <p className="text-[10px] font-semibold text-gray-300 ">you</p>
        </button>
      </div>
    </div>
  );
};

export default OutSideNav;
