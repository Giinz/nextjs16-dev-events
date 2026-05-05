export type  EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}
export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Conf 2025",
    slug: "react-conf-2025",
    location: "San Francisco, CA",
    date: "May 15-16, 2025",
    time: "9:00 AM - 5:00 PM",
  },
  {
    image: "/images/event2.png",
    title: "Next.js Summit",
    slug: "nextjs-summit",
    location: "New York, NY",
    date: "June 10-11, 2025",
    time: "8:30 AM - 6:00 PM",
  },
  {
    image: "/images/event3.png",
    title: "TypeScript World",
    slug: "typescript-world",
    location: "Seattle, WA",
    date: "July 8-10, 2025",
    time: "9:00 AM - 5:30 PM",
  },
  {
    image: "/images/event4.png",
    title: "DevOps Days London",
    slug: "devops-days-london",
    location: "London, UK",
    date: "August 12-14, 2025",
    time: "8:00 AM - 5:00 PM",
  },
  {
    image: "/images/event5.png",
    title: "Web3 Developers Hub",
    slug: "web3-developers-hub",
    location: "Austin, TX",
    date: "September 5-7, 2025",
    time: "10:00 AM - 6:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "JavaScript Jamboree",
    slug: "javascript-jamboree",
    location: "Toronto, Canada",
    date: "October 20-22, 2025",
    time: "9:30 AM - 5:30 PM",
  },
];
