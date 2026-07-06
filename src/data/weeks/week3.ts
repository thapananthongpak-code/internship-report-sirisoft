import type { WeekData } from "../../types/timesheet";

const week3: WeekData = {
  weekNumber: 3,
  title: "สัปดาห์ที่ 3",
  dateRange: "4 – 10 พ.ค. 2026",
  totalHours: 27,
  summary:
    "สัปดาห์นี้เริ่มเรียน JavaScript เป็นครั้งแรก ตั้งแต่ Loops, Variables & Types, Operators & Conditions, Functions, Events จนถึง DOM Manipulation พร้อมฝึกลงมือทำโปรเจกต์เว็บเครื่องคิดเลข โดยเป็นสัปดาห์ที่เริ่มทำงานวันละ 9 ชั่วโมงในวันที่มาทำงานจริง",
  images: ["/images/week-3/week3-01.jpg", "/images/week-3/week3-02.jpg"],
  days: [
    {
      date: "2026-05-04",
      day: "จันทร์",
      totalHours: 0,
      leaveType: "Public Holiday",
      tasks: [],
      remark: "วันฉัตรมงคล",
    },
    {
      date: "2026-05-05",
      day: "อังคาร",
      totalHours: 0,
      leaveType: "Unpaid Leave",
      tasks: [],
      remark: "ลากิจ",
    },
    {
      date: "2026-05-06",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: [
        "เรียนเรื่อง Loops -> for, while",
        "เรียนเรื่อง Variables & Types: let, const, var, string, number, boolean, null",
        "เรียนเรื่อง Operators & Conditions: if/else, &&, ||, ==, ===",
        "ฝึกทำโปรเจกต์ เว็บเครื่องคิดเลข",
      ],
    },
    {
      date: "2026-05-07",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: [
        "เรียนเรื่อง Functions -> function declaration, expression, arrow function, parameters, return",
        "เรียนเรื่อง Events: addEventListener, click, submit, input",
        "console.log เพื่อตรวจสอบค่าระหว่างพัฒนา",
        "ทำโปรเจกต์เว็บเครื่องคิดเลขต่อเนื่อง",
      ],
    },
    {
      date: "2026-05-08",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: ["เรียนเรื่อง DOM Manipulation: querySelector, querySelectorAll, getElementById"],
    },
    {
      date: "2026-05-09",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-05-10",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week3;
