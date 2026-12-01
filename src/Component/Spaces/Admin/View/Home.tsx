"use client";

import AttendanceTracking from "../../Members/Modules/AttendanceTracking";
import AdminAttendanceTracking from "../Modules/AdminAttendanceTracking";

function Home() {
  return (
    <div className="md:max-w-7xl max-w-full mx-auto flex flex-col mt-5">
      <div className="collapse collapse-arrow bg-base-100/40 backdrop-blur-[15px] border border-base-300">
        <input type="checkbox" name="my-accordion-2" defaultChecked />
        <div className="collapse-title font-semibold">
          <h2 className="lg:text-xl text-[16px] font-bold mb-2">Confirmer votre présence</h2>
        </div>
        <div className="collapse-content text-sm">
          <AttendanceTracking />
        </div>
      </div>
      <div className="collapse collapse-arrow bg-base-100/40 backdrop-blur-[15px] border border-base-300 mt-2">
        <input type="checkbox" name="my-accordion-2" />
        <div className="collapse-title font-semibold">
          <h2 className="lg:text-xl text-[16px] font-bold mb-2">
            Valider les données des membres
          </h2>
        </div>
        <div className="collapse-content text-sm">
          <div className="w-full mt-10">
            <AdminAttendanceTracking />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
