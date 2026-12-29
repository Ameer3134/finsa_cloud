// PRIVATE content. Only logged-in users ever receive this.
// Edit the text, names and links below to match your department.
import "server-only";
import type { HandbookSection, Level, PeopleGroup } from "@/lib/types";

// ----- Study materials: one Google Drive folder per level -----
export const levels: Level[] = [
  { id: "100", label: "100 Level", driveUrl: "https://drive.google.com/drive/folders/154Nwr_irg3fxNoefg0oz1Ze4FOcHcLLp", blurb: "Lecture notes, PDFs and resources for 100 level courses." },
  { id: "200", label: "200 Level", driveUrl: "https://drive.google.com/drive/folders/1DskXNBlNBH6TGlXiNGzFReZZZSnkDp37", blurb: "Lecture notes, PDFs and resources for 200 level courses." },
  { id: "300", label: "300 Level", driveUrl: "https://drive.google.com/drive/folders/1u3szPHgjqFZzpyvaizZ1-nSk2bRxKEpp", blurb: "Lecture notes, PDFs and resources for 300 level courses." },
  { id: "400", label: "400 Level", driveUrl: "https://drive.google.com/drive/folders/1ZqNVqPKsr5lW6QzajHnUgVy3c-6YvmvP", blurb: "Lecture notes, PDFs and resources for 400 level courses." },
];

// ----- People page -----
// To add a photo: put the file in public/people and add  photo: "/people/president.jpg"
// Phone numbers are optional. Use the international format with no + or spaces.
export const leader = "Face Study";

export const peopleGroups: PeopleGroup[] = [
  {
    id: "executives",
    label: "Executives",
    blurb: "The leaders running the association this session.",
    members: [
      { name: "Jamiu Muheebulah Ayinde", role: "President", photo: "/people/presido.jpg", },
      
      { name: "Akinbuli Ruth Abisola", role: "Vice President", photo: "/people/exec-vp.jpg", },

      { name: "Adepoju Abdul-Malik Moni", role: "General Secretary", photo: "/people/adepoju-malik.jpeg", },

       { name: "Adedoyin Daniel Oluwole", role: "Assistant General Secretary", photo: "/people/exec-asstgen.jpg", },

      { name: "Adedokun Jamiu Olasunkanmi", role: "Financial Secretary", photo: "/people/exec-finsec.jpg", },

      { name: "Onikeku Aliyah Oluwatomi", role: "Welfare Director", photo: "/people/image.png", },

      { name: "Owodunni Quadri Olamilekan", role: "Public Relations Officer", photo: "/people/exec-pro.jpg", },

      { name: "Jamiu Mutmainnah Morenikeji", role: "Social Director", photo: "/people/exec-social.jpg", },
      
      { name: "Bello Abdul-Malik Adebayo", role: "Sports Director", photo: "/people/exec-sport.jpg", } 
     
      
    ],
  },
  {
    id: "src",
    label: "SRC",
    blurb: "Student Representatives.",
    members: [

      { name: "Ajayi Elizabeth", role: "Speaker", photo: "/people/src-speaker.jpg", },

      { name: "Oyunkunle David", role: "Clerk", photo: "/people/src-clerk.jpg", },

      { name: "Abdul-Azeem Abdul-Salam", role: "Chief Whip", photo: "/people/src-chiefwhip.jpg", },


      { name: "Quadri Ameerah", role: "Student Representative", photo: "/people/src-quadri.jpg", },

      { name: "Adeagbo Bolanle", role: "Student Representative", photo: "/people/src-adeagbo.jpg", },

      { name: "Imran Ademola", role: "Student Representative", photo: "/people/src-imran.jpg", },

      { name: "Oguntimileyin Latifat Jadesola", role: "Student Representative", photo: "/people/src-oguntimeyin.jpg", },

      { name: "Balogun Ganiyah Adebisi", role: "Student Representative", photo: "/people/src-balogun.jpg", },

      { name: "Fakunle Ayomide", role: "Student Representative", photo: "/people/src-fakunle.jpg", }








    ],
  },
  {
    id: "tutors",
    label: "Tutors",
    blurb: "Students who run tutorials and help with hard courses.",
    members: [
      { name: "Abdulwahab O. Robiah", role: "Head of Academics, 300 Level", photo: "/people/robiah.jpeg", },
      { name: "Fakunle Ayomide Paul", role: "Tutor, 200 Level", photo: "/people/tutor-fakunle.jpg", },
      { name: "Emmanuel Adedokun", role: "Tutor, 300 Level", photo: "/people/tutor-emmanuel.jpg", },

      { name: "Bello Kabirat O.", role: "Tutor, 300 Level", photo: "/people/tutor-kabirat.jpg", },
      { name: "Alli Aishat", role: "Tutor, 300 Level", photo: "/people/tutor-aishat.jpg", },
      { name: "Rofiat Abidemi", role: "Tutor", photo: "/people/tutor-rofiat.jpg", },
      { name: "David Omobolaji Sami", role: "Tutor, 300 Level", photo: "/people/tutor-sami.jpg", },
      { name: "Popoola Abduljawad", role: "Tutor", photo: "/people/tutor-popoola.jpg", },
    ]
  },
  {
    id: "editorial",
    label: "Editorial Board",
    blurb: "The team behind the association’s publications.",
    members: [
      { name: "Samad Kazeem", role: "Editor-in-Chief", photo: "/people/ed-samad.jpg", },
      { name: "Jamiu Olasunkanmi Adedokun", role: "Member", photo: "/people/exec-finsec.jpg", },
      { name: "Emmanuel Kanyinsola Suzan", role: "Member", photo: "/people/ed-emmanuel.jpg",  },
      { name: "Owodunni Quadri Olamilekan", role: "Member", photo: "/people/exec-pro.jpg", },
      { name: "Abdul-Rasak Zainab Omolabake", role: "Member", photo:"/people/ed-zainab.jpg" },

      { name: "AbdulKareem Abdulgafar", role: "Member", photo: "/people/gafar.jpeg" },

      { name: "Abdul-Salam Abdul-Azeem", role: "Member", photo: "/people/src-chiefwhip.jpg" },

      { name: "Imran Abimbola", role: "Member", photo: "/people/src-imran.jpg" },

    ],
  },
  {
    id: "lecturers",
    label: "Lecturers",
    blurb: "Academic staff of the Department of Finance.",
    members: [
      { name: "Dr. Bilqees Ayoola Abdulmumin", role: "Head of Department" },
       { name: "Prof.Muftau Adeniyi Ijaiya ", role: "" },
      { name: "Prof. Ibrahim Bello Abdullahi", role: "" },
      { name: "Prof. Micheal Adebayo Ajayi", role: "" },
      { name: "Prof. Rihanat Idowu Abdulkadir", role: "" },
      { name: "Dr. Oyebola Fatima Etudaiye-Muhtar", role: "" },
      { name: "Dr. Abdulrazaq Taiye Jimoh", role: "" },
      { name: "Dr. kayode David Kolawole", role: "" },
      { name: "Mr. Nurudeeen Adeshola Haliru", role: "" },


     

    ],
  },
];

// ----- Handbook -----
export const handbookPdfUrl = "https://drive.google.com/file/d/1RFd-HWKmV4YqN2muxpW-15tWNpbAUyDG/view?usp=drivesdk";

export const handbookSections: HandbookSection[] = [
  { title: "Welcome to the Department", items:["Welcome to the Department of Finance, a centre of excellence dedicated to developing competent, ethical, and innovative finance professionals.We are committed to delivering quality education and research that prepare students for the evolving demands of the financial world. Our programmes emphasise strong theoretical foundations, practical relevance, ethical conduct, and critical thinking, supported by experienced faculty. Through rigorous academic training, research, and professional development opportunities, we equip our students with the knowledge and skills needed to excel in academia, industry, and public service."] },

  { title: "Brief History", items: ["The Department of Finance traces its roots to the Department of Accounting & Finance, which was established in 1981 under the leadership of the late Professor B.O. Ogundele. The first set of students was admitted in the 1981/82 session and graduated in 1984/85. In the 2012/2013 academic session, the department was split into the separate Departments of Accounting and Finance. Professor M.A. Ijaiya served as the pioneer Head of the Department of Finance. Today, the department offers undergraduate (B.Sc.), Master’s (M.Sc.), and Doctoral (Ph.D.) programmes in Finance, and its graduates continue to make significant contributions across the public and private sectors in Nigeria and beyond."] },


  { title: "Vision", items: ["To build globally competitive financial experts equipped with high-level skills and problem-solving abilities in a dynamic financial system."]},


  { title: "Mission", items: [ "To prepare our students for professional and academic careers in finance and related disciplines."] },





  { title: "Registration & Course Registration", items: [" All students (fresh and returning) must complete course registration within the official registration period stated on the University academic calendar.", " Registration is done on the University Student Portal after payment of school fees.", " Consult your Level Adviser before registering to confirm the correct courses for your level.", "  Late registration attracts a penalty and has a strict deadline. After the late registration window closes, a student is deemed to have voluntarily withdrawn for that session.", "Keep a printed copy of your course registration form. You will need it for examinations and clearance.", "  You can only register courses you are eligible for.", " Ensure your registration is fully completed and approved before lectures begin.", " For portal issues, visit the COMSIT help desk or contact your Level Adviser." ] },


  { title: "Attendance Requirements", items: [" Students must attend at least 75% of lectures to be eligible to sit for the examination in any course.", " A student who is absent from the University for more than six weeks in a semester without official permission is deemed to have voluntarily withdrawn."] },


  { title: "Examination Rules (key points)", items: [" Only duly registered students are eligible to write examinations.", " Arrive at least 30 minutes before the start of each paper.", " Bring your Student ID Card and Course Registration Form.", " Sign the attendance register at the beginning of every paper.", " Use only your matriculation number (no names) on answer booklets", " You may not leave the examination hall until at least 75% of the allotted time has elapsed.", "Prohibited items include mobile phones, smartwatches, earbuds, flash drives, handbags, books, notes, and any unauthorised materials (whether switched on or off). These will be confiscated.", " Absence from an examination without a valid, documented reason (e.g., medical report from the University Health Services) results in a fail. Ignorance of the timetable is not accepted as an excuse."] },




  { title: "Course Structure", items: ["B.Sc. Finance Programme; Duration: 4 years (UTME) or 3 years (Direct Entry)", "UTME: Five O’Level credits including English Language, Mathematics, and Economics, plus two other relevant subjects (Government, Financial Accounting, Commerce, etc.), in not more than two sittings.", "Direct Entry: A’Level passes in relevant subjects, or ND/HND (Upper Credit) in a related discipline, plus the O’Level requirements above.", "For the full list of courses by level, refer to the official Departmental Handbook."] },


  { title: "Code of Conduct", items: ["Students of the Department of Finance are expected to uphold the University of Ilorin’s core values of Integrity, Networking, Justice, Excellence, Compassion and Teamwork (INJECT) and the motto Probitas Doctrina (Learning and Character).", "Maintain academic integrity at all times. Examination malpractice (including possession of unauthorised materials, collusion, impersonation, or writing on behalf of another student) attracts severe penalties, including rustication or expulsion.", " Dress modestly and in accordance with the University dress code.", "Respect lecturers, staff, and fellow students.", "  Avoid any form of misconduct that disrupts academic activities or brings the Department or University into disrepute.", "Use University facilities responsibly."] },


  { title: "Important Contacts", items: ["President FINSA, Jamiu Muheebulah Ayinde. Tel:07043301344. E-Mail:President.finsa@outlook.com.", "Public Relations Officer, FINSA. Owodunni Quadri, Tel: 07030704485, E-mail: profinsa956@gmail.com", "Welfare Director, FINSA. Onikeku Aliyah, Tel: 09169196853"] },
];
