import type { WeekData } from "../../types/timesheet";

const week4: WeekData = {
  weekNumber: 4,
  title: "สัปดาห์ที่ 4",
  dateRange: "11 – 17 พ.ค. 2026",
  totalHours: 42,
  summary:
    "สัปดาห์นี้เริ่มฝึกการคิดวิเคราะห์เชิงธุรกิจ ศึกษาแนวคิดเว็บไซต์ e-commerce การวาง Business Flow และ Stakeholder จากนั้นลงมือออกแบบ Wireframe ของเว็บไซต์ e-commerce ของตัวเองจนครบ 3 ฉบับ เพื่อใช้นำเสนอความก้าวหน้า",
  images: ["/images/week-4/week4-01.jpg", "/images/week-4/week4-02.jpg"],
  days: [
    {
      date: "2026-05-11",
      day: "จันทร์",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: [
        "เรียนเรื่องแนวคิดเว็บไซต์ e-commerce เบื้องต้น",
        "วิเคราะห์การใช้ loop และ component ในการจัด layout/element เพื่อเตรียมนำเสนอ",
      ],
    },
    {
      date: "2026-05-12",
      day: "อังคาร",
      timeIn: "09:00",
      timeOut: "19:00",
      breakHours: 1,
      totalHours: 9,
      tasks: [
        "เรียนเรื่อง Business Flow และ Stakeholder",
        "วิเคราะห์แนวคิดธุรกิจ e-commerce ของตัวเองเพื่อเตรียมนำเสนอ",
      ],
    },
    {
      date: "2026-05-13",
      day: "พุธ",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Business Flow และ Stakeholder (ต่อเนื่อง)", "สร้าง Wireframe สำหรับนำเสนอ (1/3)"],
    },
    {
      date: "2026-05-14",
      day: "พฤหัสบดี",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Business Flow และ Stakeholder (ต่อเนื่อง)", "สร้าง Wireframe สำหรับนำเสนอ (2/3)"],
    },
    {
      date: "2026-05-15",
      day: "ศุกร์",
      timeIn: "09:00",
      timeOut: "18:00",
      breakHours: 1,
      totalHours: 8,
      tasks: ["เรียนเรื่อง Business Flow และ Stakeholder (ต่อเนื่อง)", "สร้าง Wireframe สำหรับนำเสนอ (3/3)"],
    },
    {
      date: "2026-05-16",
      day: "เสาร์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
    {
      date: "2026-05-17",
      day: "อาทิตย์",
      totalHours: 0,
      leaveType: "Weekend",
      tasks: [],
    },
  ],
};

export default week4;
