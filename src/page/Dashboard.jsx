import Center from "../component/Home/CenterSize";
import Left from "../component/Home/LeftSide";
import Right from "../component/Home/RightSide";
import Navber from "../component/Navber";

function Dashboard() {
  return (
    <div className="bg-slate-100 h-screen w-full overflow-hidden flex flex-col ">
      {/* Navbar fixed at the top */}
      <div className="h-16 shrink-0 z-50 mb-5">
        <Navber />
      </div>

      {/* Main Container: Centered, constrained width, and full height */}
      <div className="flex justify-center w-full max-w-[1400px] mx-auto gap-3 pt-3 px-3 h-[calc(100vh-80px)]">
        {/* Left Side */}
        <div className="w-[350px] hidden lg:block overflow-y-auto scrollbar-hide">
          <Left />
        </div>

        {/* Center */}
        <div className="w-full lg:w-[700px] overflow-y-auto scrollbar-hide">
          <Center />
        </div>

        {/* Right Side */}
        <div className="w-[350px] hidden lg:block overflow-y-auto scrollbar-hide pb-5">
          <Right />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
