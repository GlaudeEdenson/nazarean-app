import {
  addDays,
  endOfMonth,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { useMemo, useState } from "react";
import { fr } from "date-fns/locale";
import useGetAttendanceTracking from "@/src/hooks/useGetAttendanceTracking";
import { AttendanceTracking } from "@/src/Type/modules";
import { AdminIcon, UserIcon, UsersIcon } from "@/src/Lib/icons";
import useGetUsers from "@/src/hooks/userGetUsers";
import Loading from "@/src/Component/Loading/Loading";
import TrackingValidateModal from "./TrackingValidateModal";

type MonthValue = "all" | number;

export default function AdminAttendanceTracking() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const [selectedMonth, setSelectedMonth] = useState<MonthValue>(currentMonth);
  const { users, loading: userLoading, error: userError } = useGetUsers();
  const [selectedUser, setSelectedUser] = useState<string | undefined>(
    undefined,
  );
  const [selectedTrackData, setSelectedTrackData] =
    useState<AttendanceTracking | null>(null);

  const {
    atendanceTracking,
    loading: atendanceTrackingLoading,
    error: atendanceTrackingError,
  } = useGetAttendanceTracking(selectedUser, { waitForUserId: false });

  function getMonthWeeks(year: number, month: number): Date[][] {
    const monthStart = startOfMonth(new Date(year, month, 1));
    const monthEnd = endOfMonth(new Date(year, month, 1));

    let currentWeekStart = startOfWeek(monthStart, { weekStartsOn: 1 });

    const weeks: Date[][] = [];

    while (currentWeekStart <= monthEnd) {
      const week = Array.from({ length: 7 }, (_, index) =>
        addDays(currentWeekStart, index),
      );

      const containsMonthDate = week.some((date) =>
        isSameMonth(date, monthStart),
      );

      if (containsMonthDate) {
        weeks.push(week);
      }

      currentWeekStart = addDays(currentWeekStart, 7);
    }

    return weeks;
  }
  const monthWeeks = useMemo(() => {
    if (selectedMonth === "all") {
      return [];
    }

    return getMonthWeeks(currentYear, selectedMonth);
  }, [currentYear, selectedMonth]);

  const weeks = useMemo(() => {
    return monthWeeks.map((_, index) => ({
      label: `S${index + 1}`,
      value: index,
    }));
  }, [monthWeeks]);
  const currentWeekMonday = useMemo(
    () => startOfWeek(today, { weekStartsOn: 1 }),
    [],
  );

  const [selectedDate, setSelectedDate] = useState<Date | null>(
    currentWeekMonday,
  );

  function getCurrentWeekIndex(): number {
    const weeksOfCurrentMonth = getMonthWeeks(currentYear, currentMonth);
    const idx = weeksOfCurrentMonth.findIndex((week) =>
      week.some((date) => isSameDay(date, currentWeekMonday)),
    );
    return idx === -1 ? 0 : idx;
  }
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeekIndex);

  const monthFilter = useMemo(() => {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(currentYear, index, 1);

      return {
        label: format(date, "MMMM", {
          locale: fr,
        }),

        value: index,
      };
    });
  }, [currentYear]);

  function handleWeekChange(weekIndex: number) {
    setSelectedWeek(weekIndex);
    setSelectedDate(null);
  }

  function handleMonthChange(month: MonthValue) {
    setSelectedMonth(month);

    setSelectedWeek(0);
    setSelectedDate(null);
  }
  return (
    <div className="bg-info-content/40 backdrop-blur-[15px] p-4 rounded-box border border-base-300">
      <div className="bg-base-100/25 backdrop-blur-[15px] w-full p-2 rounded-box">
        <form className="filter flex-nowrap overflow-auto">
          {monthFilter.map((monthFilter, i) => (
            <input
              key={i}
              className={`btn ${selectedMonth === monthFilter.value ? "bg-secondary text-white" : ""}`}
              type="checkbox"
              checked={selectedMonth === monthFilter.value}
              onChange={() => handleMonthChange(monthFilter.value)}
              name={monthFilter.label}
              aria-label={monthFilter.label}
            />
          ))}
        </form>
      </div>
      <div className="flex md:gap-4 gap-1">
        {weeks.map((week, i) => (
          <button
            key={i}
            className={`w-full mt-2 p-2 cursor-pointer ${selectedWeek === week.value ? "bg-secondary font-bold" : ""} bg-base-100 duration-200 ease-in rounded-box shadow`}
            onClick={() => handleWeekChange(week.value)}
          >
            {week.label}
          </button>
        ))}
      </div>
      <div className="flex flex-col md:flex-row gap-4 mt-4">
        <div className="w-full md:w-1/3 bg-base-100/50 backdrop-blur-[15px] shadow p-4 rounded-box flex flex-col gap-4 items-stretch max-h-75 overflow-auto">
          <button
            className={`flex w-full bg-base-100 shadow p-3 rounded-box items-center justify-center gap-2 cursor-pointer border border-base-300 hover:bg-primary hover:text-black ${selectedUser === undefined && "bg-primary text-black"}`}
            onClick={() => setSelectedUser(undefined)}
          >
            <UsersIcon style="size-4.5!" />
            Tout
          </button>
          {!userError && !userLoading ? (
            users.map((user) => (
              <button
                className={`flex w-full bg-base-200 shadow p-3 rounded-box items-center justify-center gap-2 cursor-pointer border border-base-300 hover:bg-primary hover:text-black ${selectedUser === user.uid && "bg-primary text-black"}`}
                key={user.uid}
                onClick={() => setSelectedUser(user.uid)}
              >
                {user.role === "admin" ? (
                  <AdminIcon style="size-4.5!" />
                ) : user.role === "member" ? (
                  <UserIcon style="size-4.5!" />
                ) : (
                  ""
                )}
                <span>
                  {user.firstname} {user.lastname}
                </span>
              </button>
            ))
          ) : (
            <Loading />
          )}
        </div>
        <div className="w-full h-fit p-4 bg-base-200/20 backdrop-blur-[15px]  flex flex-wrap gap-2 md:items-start border border-base-300 rounded-box">
          {atendanceTrackingError ? (
            <p className="text-error">{atendanceTrackingError}</p>
          ) : atendanceTrackingLoading ? (
            <Loading />
          ) : atendanceTracking.length > 0 ? (
            atendanceTracking.map((data, i) => {
              const statusLabel =
                data.status.value === "present" &&
                data.status.state === "pending"
                  ? "En attente"
                  : {
                      present: "Présent",
                      absent: "Absent",
                      late: `Retard ${data.status.lateDuration === undefined ? "" : `: ${data.status.lateDuration} minutes`}`,
                    }[data.status.value];

              const styles = `tooltip w-[22%] lg:w-[13%] sm:w-[17%] p-2 rounded-box text-black ${data.status.value === "present" && data.status.state === "validate" && "bg-success"} ${data.status.value === "present" && data.status.state === "pending" && "bg-[#aaa]"} ${data.status.value === "late" && "bg-warning"} ${data.status.value === "absent" && "bg-error"} ease-in duration-200 shadow flex items-center justify-center cursor-pointer h-fit`;

              return (
                <TrackingValidateModal
                  key={i}
                  toolTipText={statusLabel}
                  buttonText={format(
                    data.attendanceTrackingDay.toDate(),
                    "dd/MM",
                    {
                      locale: fr,
                    },
                  )}
                  buttonStyle={styles}
                  trackData={data}
                  selectedTrackData={selectedTrackData}
                  setSelectedTrackData={setSelectedTrackData}
                />
              );
            })
          ) : (
            <p>Aucune données pour cet utilisateur !</p>
          )}
        </div>
      </div>
    </div>
  );
}
