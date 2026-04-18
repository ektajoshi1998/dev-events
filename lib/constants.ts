export interface Event {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    image: "/images/event1.png",
    title: "Google I/O Connect Bengaluru",
    slug: "google-io-connect-bengaluru-2026",
    location: "Bengaluru, India",
    date: "July 25, 2026",
    time: "9:00 AM IST",
  },
  {
    image: "/images/event2.png",
    title: "React Summit Amsterdam",
    slug: "react-summit-amsterdam-2026",
    location: "Amsterdam, Netherlands",
    date: "June 12, 2026",
    time: "10:00 AM CEST",
  },
  {
    image: "/images/event3.png",
    title: "ETHGlobal New York Hackathon",
    slug: "ethglobal-new-york-2026",
    location: "New York City, USA",
    date: "September 18, 2026",
    time: "6:00 PM EDT",
  },
  {
    image: "/images/event4.png",
    title: "PyCon India",
    slug: "pycon-india-2026",
    location: "Hyderabad, India",
    date: "October 3, 2026",
    time: "8:30 AM IST",
  },
  {
    image: "/images/event5.png",
    title: "JSNation US",
    slug: "jsnation-us-2026",
    location: "New York City, USA",
    date: "November 6, 2026",
    time: "9:30 AM EDT",
  },
  {
    image: "/images/event6.png",
    title: "DevOpsDays Singapore",
    slug: "devopsdays-singapore-2026",
    location: "Singapore",
    date: "August 21, 2026",
    time: "9:00 AM SGT",
  },
];
