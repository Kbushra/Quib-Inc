export type Project = {
  name: string;
  image: string;
  href: string;
  external: boolean;
};

export const projects: Project[] = [
  {
    name: "Newhome Studios",
    image: "/assets/projects/newhomestudios.png",
    href: "https://newhomestudios.neocities.org/",
    external: true,
  },
  {
    name: "Floweytale",
    image: "/assets/projects/floweytale-website.png",
    href: "https://floweytale.org/",
    external: true,
  },
  {
    name: "User Manager",
    image: "/assets/projects/user-manager.png",
    href: "https://quib-inc-user-manager.vercel.app/",
    external: true,
  },
  {
    name: "Screensaver",
    image: "/assets/projects/screensaver.png",
    href: "/projects/screensaver/index.html",
    external: false,
  },
];