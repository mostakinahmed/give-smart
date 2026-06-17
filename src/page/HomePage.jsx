import Center from "../component/Home/CenterSize";
import Left from "../component/Home/LeftSide";
import Right from "../component/Home/RightSide";
import Navber from "../component/Navber";

function HomePage() {
  return (
    <div className="bg-slate-100 h-screen w-full overflow-hidden flex flex-col ">
      {/* Navbar fixed at the top */}
      <div className="h-16 shrink-0 z-50 mb-5">
        <Navber />
      </div>

      {/* Main Container: Full height minus navbar */}
      <div className="flex-1 overflow-hidden mx-auto w-full flex gap-3 pt-3 px-3">
        
        {/* Left Side: Fixed height, scrolls independently */}
        <div className="w-[25%] hidden lg:block h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
          <Left />
        </div>

        {/* Center: Fixed height, scrolls independently */}
        <div className="w-full lg:w-[50%] h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
          <Center />
        </div>

        {/* Right Side: Fixed height, scrolls independently */}
        <div className="w-[25%] hidden lg:block  overflow-y-auto scrollbar-hide pb-5">
          <Right />
        </div>
      </div>
    </div>
  );
}

export default HomePage;