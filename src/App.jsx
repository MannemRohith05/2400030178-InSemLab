import React, { useState } from "react";
import "./App.css";

const events = [
  { date: "2025-01-26", title: "Republic Day", description: "National holiday" },
  { date: "2025-03-08", title: "Holi", description: "Festival of colors" },
  { date: "2025-05-01", title: "Labour Day", description: "Public holiday" },
  { date: "2025-08-15", title: "Independence Day", description: "National holiday" },
  { date: "2025-10-22", title: "Holiday", description: "Office closed" },
  { date: "2025-12-25", title: "Christmas", description: "Merry Christmas!" },
];

export default function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [year, setYear] = useState(2025);

  const handleDateClick = (month, day) => {
    const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;
    setSelectedDate(fullDate);
    const event = events.find((e) => e.date === fullDate);
    setSelectedEvent(event || null);
  };

  const months = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="calendar-container">
      <h1 className="year-title">{year} Calendar</h1>

      <div className="year-grid">
        {months.map((month) => {
          const monthName = new Date(year, month).toLocaleString("default", {
            month: "long",
          });
          const daysInMonth = new Date(year, month + 1, 0).getDate();

          return (
            <div key={month} className="month-card">
              <h3 className="month-header">{monthName}</h3>

              <div className="calendar-grid">
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;
                  const fullDate = `${year}-${String(month + 1).padStart(
                    2,
                    "0"
                  )}-${String(day).padStart(2, "0")}`;
                  const isEvent = events.some((e) => e.date === fullDate);
                  const isSelected = selectedDate === fullDate;

                  return (
                    <div
                      key={day}
                      onClick={() => handleDateClick(month, day)}
                      className={`day-box ${isEvent ? "event-day" : ""} ${
                        isSelected ? "selected" : ""
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedEvent ? (
        <div className="event-details">
          <h3>{selectedEvent.title}</h3>
          <p>{selectedEvent.description}</p>
        </div>
      ) : selectedDate ? (
        <p className="no-event">No events on this date.</p>
      ) : null}
    </div>
  );
}
