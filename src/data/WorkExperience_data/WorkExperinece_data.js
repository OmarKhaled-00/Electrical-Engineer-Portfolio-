import { ICONS } from "../../constants/icons/icons";

export const WorkExperience_data = {
  main_title: {
    title: "Work Experience",
    icon: ICONS.career,
  },

  timeline: [
    {
      id: 1,
      career_title: "Electrical Engineering Intern",
      career_company: "Egyptian Drilling Company",
      career_place: "Cairo, Egypt",
      career_date: {
        start_date: "Jun 2026",
        end_date: "Jul 2026",
      },
      career_discribtion:
        "Gained foundational knowledge of electrical systems used in drilling operations through technical sessions, site observations, and guided learning activities. Studied electrical maintenance, inspection, troubleshooting, and preventive maintenance procedures for industrial equipment and power systems. Learned about HSE standards, electrical safety practices, control circuits, electrical drawings, and testing & commissioning processes under the guidance of experienced engineers.",
    },

    {
      id: 2,
      career_title: "Research and Development Engineer",
      career_company: "Smart Technology",
      career_place: "Mansoura, Egypt",
      career_date: {
        start_date: "Feb 2025",
        end_date: "May 2025",
      },
      career_discribtion:
        "Managed the technical operation and maintenance of engineering laboratories, ensuring the reliability of electrical and embedded systems equipment. Monitored instructor performance, prepared technical evaluation reports, and supported continuous improvement in training quality and instructional delivery. Designed and developed practical engineering projects, technical training materials, and laboratory exercises covering electrical, mechatronics, and embedded systems.",
    },
  ],
};
