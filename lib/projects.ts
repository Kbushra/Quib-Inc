export type Project = {
  name: string;
  image: string;
  href: string;
  external: boolean;
};

export const projects: Project[] = [
  {
    name: "Newhome Studios",
    image: "/assets/images/newhomestudios.png",
    href: "https://newhomestudios.neocities.org/",
    external: true,
  },
  {
    name: "Floweytale",
    image: "/assets/images/floweytale-website.png",
    href: "https://floweytale.org/",
    external: true,
  },
  {
    name: "User Manager",
    image: "/assets/images/user-manager.png",
    href: "https://quib-inc-user-manager.vercel.app/",
    external: true,
  },
  {
    name: "Screensaver",
    image: "/assets/images/screensaver.png",
    href: "/showcase/screensaver/index.html",
    external: false,
  },
];