"use client";
import AttendanceTracking from "../Modules/AttendanceTracking";

function Home() {
  return (
    <div className="md:max-w-7xl max-w-full mx-auto flex flex-col mt-5">
      <AttendanceTracking />
    </div>
  );
}

export default Home;
