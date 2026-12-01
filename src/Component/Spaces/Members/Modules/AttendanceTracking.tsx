

import {
  addDays,
  endOfMonth,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { fr } from "date-fns/locale";
import { useMemo, useState } from "react";
import useGetCurrentUser from "@/src/hooks/useGetCurrentUser";
import { ArrowRightIcon } from "@/src/Lib/icons";
import useGetAttendanceTracking from "@/src/hooks/useGetAttendanceTracking";
import Loading from "@/src/Component/Loading/Loading";
import SelectField from "@/src/Component/Fields/SelectField";
import ValidateFormModal from "./Modal";

type MonthValue = "all" | number;

type DateOption = {
  label: string;
  value: string;
  date: Date;
};

function AttendanceTracking() {
  const [error, setError] = useState("");
  const { currentUser, loading: userLoading } = useGetCurrentUser();
  const today = new Date();
  const {
    atendanceTracking,
    loading: atendanceTrackingLoading,
    error: atendanceTrackingError,
  } = useGetAttendanceTracking(currentUser?.uid);

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentWeekMonday = useMemo(
    () => startOfWeek(today, { weekStartsOn: 1 }),
    [],
  );

  const [selectedMonth, setSelectedMonth] = useState<MonthValue>(currentMonth);
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeekIndex);
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    currentWeekMonday,
  );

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

  const days: DateOption[] = useMemo(() => {
    if (selectedMonth === "all") {
      return [];
    }

    const week = monthWeeks[selectedWeek];

    if (!week) {
      return [];
    }

    return week.map((date) => ({
      label: format(date, "EEEE dd/MM/yyyy", {
        locale: fr,
      }),

      value: date.toISOString(),

      date,
    }));
  }, [monthWeeks, selectedMonth, selectedWeek]);

  function handleMonthChange(month: MonthValue) {
    setSelectedMonth(month);

    setSelectedWeek(0);
    setSelectedDate(null);
  }

  function handleWeekChange(weekIndex: number) {
    setSelectedWeek(weekIndex);

    setSelectedDate(null);
  }

  function getCurrentWeekIndex(): number {
    const weeksOfCurrentMonth = getMonthWeeks(currentYear, currentMonth);
    const idx = weeksOfCurrentMonth.findIndex((week) =>
      week.some((date) => isSameDay(date, currentWeekMonday)),
    );
    return idx === -1 ? 0 : idx;
  }

  function handleDayChange(value: string) {
    const date = new Date(value);
    setSelectedDate(date);
  }

  const selectedDateValue = selectedDate?.toISOString() ?? null;

  if (userLoading) {
    return <Loading />;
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
        <div className="w-full md:w-1/2  gap-2">
          <div className="w-full p-2 bg-base-200/20 backdrop-blur-[15px] flex flex-col md:flex-row gap-2 items-stretch md:items-center border border-base-300 rounded-box overflow-auto">
            <div className="w-full md:w-[50%]">
              <SelectField
                options={days}
                value={selectedDateValue ?? ""}
                onChange={(e) => handleDayChange(e.target.value)}
              />
            </div>

            <div className="flex justify-center md:justify-start">
              <span className="p-2 bg-primary text-white rounded-box w-10 h-10 flex items-center justify-center rotate-90 md:rotate-0">
                <ArrowRightIcon style="size-4.5!" />
              </span>
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              <ValidateFormModal
                style="bg-success"
                buttonText="Présent"
                title="Validation"
                validateTextBtn="Valider"
                textcontent=" Cliquez sur (valider) pour confirmer présence"
                onCancel={() => {}}
                selectedDate={selectedDate}
                statusValue="present"
                setError={setError}
              />

              <ValidateFormModal
                style="bg-warning"
                buttonText="Retard"
                title="Justification"
                validateTextBtn="Justifier"
                textcontent="Veuillez justifier votre retard !"
                placeholder="Veuillez indiquer la raison de votre retard"
                onCancel={() => {}}
                isNotPresent={true}
                selectedDate={selectedDate}
                statusValue="late"
                setError={setError}
                isLate={true}
              />

              <ValidateFormModal
                style="bg-error"
                buttonText="Absent"
                title="Justification"
                validateTextBtn="Justifier"
                textcontent="Veuillez justifier votre absence !"
                placeholder="Veuillez indiquer la raison de votre absence"
                onCancel={() => {}}
                isNotPresent={true}
                selectedDate={selectedDate}
                statusValue="absent"
                setError={setError}
              />
            </div>
          </div>
          {error && <p className="text-error">Erreur : {error}</p>}
        </div>
        {atendanceTracking.length > 0 ? (
          <div className="w-full md:w-1/2">
            <div className="w-full p-2 bg-base-200/20 backdrop-blur-[15px] flex flex-wrap gap-2 md:items-center border border-base-300 rounded-box">
              {!atendanceTrackingError && !atendanceTrackingLoading ? (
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
                  return (
                    <div
                      className={`tooltip w-[22%] lg:w-[18%] sm:w-[17%] p-2 rounded-box text-black ${data.status.value === "present" && data.status.state === "validate" && "bg-success"} ${data.status.value === "present" && data.status.state === "pending" && "bg-[#aaa]"} ${data.status.value === "late" && "bg-warning"} ${data.status.value === "absent" && "bg-error"} ease-in duration-200 shadow flex items-center justify-center cursor-default`}
                      data-tip={statusLabel}
                      key={i}
                    >
                      <span>
                        {format(data.attendanceTrackingDay.toDate(), "dd/MM", {
                          locale: fr,
                        })}
                      </span>
                    </div>
                  );
                })
              ) : (
                <Loading />
              )}
            </div>
          </div>
        ) : (
          <p>Votre planning est vide !</p>
        )}
      </div>
    </div>
  );
}

export default AttendanceTracking;
