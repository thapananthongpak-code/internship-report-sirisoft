import type { WeekData } from "../../types/timesheet";

const week5: WeekData = {
  weekNumber: 5,
  title: "สัปดาห์ที่ 5",
  dateRange: "18 – 24 พ.ค. 2026",
  totalHours: 40,
  summary:
    "สัปดาห์นี้เริ่มเรียนเรื่อง Routing และ JSX ด้วย React Router (BrowserRouter, Routes, Router) พร้อมจัดทำเอกสารสรุปผลการเรียนรู้ประจำเดือนแรก (Learning Report) และมีโอกาสออกไปดูงานจริงนอกสถานที่ (Onsite) ที่ GISTDA",
  images: [
    "/images/week-5/week5-01.jpg",
    "/images/week-5/week5-02.jpg",
    "/images/week-5/week5-03.jpg",
    "/images/week-5/week5-04.jpg",
  ],

  days: [
    {
      date: "2026-05-18",
      day: "จันทร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Routing และ JSX", "BrowserRouter, Routes, Router"],
    },
    {
      date: "2026-05-19",
      day: "อังคาร",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Routing และ JSX (ฝึกฝนต่อเนื่อง)", "BrowserRouter, Routes, Router"],
    },
    {
      date: "2026-05-20",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["ทำเอกสารนำเสนอ Learning Report ประจำเดือนที่ 1"],
    },
    {
      date: "2026-05-21",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["Onsite ดูงานที่ GISTDA"],
    },
    {
      date: "2026-05-22",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["ทำเอกสารนำเสนอ Learning Report ประจำเดือนที่ 1 (ต่อเนื่อง)"],
    },
    {
      date: "2026-05-23",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-05-24",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week5;
