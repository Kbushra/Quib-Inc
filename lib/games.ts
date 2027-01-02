import { Studio } from "./misc";

export type Game =
{
    slug: string;
    name: string;
    studio: Studio;
    tag: string;
    description: string;
    cover: string;

    itch?: string;
    download?: string;

    embed?: string;
    embedWidth?: number;
    embedHeight?: number;

    gallery?: string[];
    featured?: boolean;
};

export const games: Game[] =
[
    {
        slug: "polydraws",
        name: "Polydraws",
        studio: "quib-inc",
        tag: "mini jam 177, paper",
        description:
        "Game made for the Mini Jam 177: Paper. A platformer where you morph through 3 shapes. Takes around 15 minutes to finish.",
        cover: "/assets/images/polydrawstitle.png",

        itch: "https://keepchatting.itch.io/polydraws",
        download: "/games/polydraws/polydraws.zip",

        embed: "/games/polydraws/index.html",
        embedWidth: 1366,
        embedHeight: 768,

        featured: true,
    },
    {
        slug: "chargecycle",
        name: "Charge Cycle",
        studio: "quib-inc",
        tag: "mini jam 179, energy",
        description:
        "Game made for the Mini Jam 179: Energy. The CPU's having a bit of a meltdown and its your job to repair it! You have limited power though, and so does the CPU it seems...",
        cover: "/assets/images/chargecycletitle.png",

        itch: "https://keepchatting.itch.io/charge-cycle",
        download: "/games/chargecycle/chargecycle.zip",

        embed: "/games/chargecycle/index.html",
        embedWidth: 1366,
        embedHeight: 768,

        featured: true,
    },
    {
        slug: "nestkeeping",
        name: "Nestkeeping",
        studio: "quib-inc",
        tag: "mini jam 184, birds",
        description:
        "Game made for the Mini Jam 184: Birds. You're a bird, and you want to do bird things, but those pesky ravens want to eat your eggs for breakfast! You have to do everything in under one minute so they dont take away your children forever.",
        cover: "/assets/images/nestkeepingtitle.png",

        itch: "https://keepchatting.itch.io/nestkeeping",
        download: "/games/nestkeeping/nestkeeping.zip",

        embed: "/games/nestkeeping/index.html",
        embedWidth: 1280,
        embedHeight: 960,
        
        featured: true,
    },
    {
        slug: "sweetechos",
        name: "Sweet Echos",
        studio: "quib-inc",
        tag: "autumn jam 2026, scare",
        description:
        "A game made for the NHS Private Autumn Jam 2026, following the theme of Scare and limitation of Cutting. You play as a cute poltergeist scaring (and possibly murdering) people in the physical realm for their echos, which can be traded for items in the spiritual realm that other eager ghosts may want.",
        cover: "/assets/images/sweetechos.png",

        itch: "https://keepchatting.itch.io/sweet-echos",
        download: "/games/sweetechos/sweetechos.zip",

        embed: "/games/sweetechos/index.html",
        embedWidth: 1280,
        embedHeight: 720,

        featured: true,
    },
    {
        slug: "polarising",
        name: "So Polarising!",
        studio: "quib-inc",
        tag: "prototype, pizza tower inspired",
        description:
        "Game inspired by Pizza Tower. Propel yourself with magnets to fling through rooms and wind through the course into freedom. Still a concept — extra hands very welcome.",
        cover: "/assets/images/polarisingtitle.png",

        itch: "https://keepchatting.itch.io/so-polarising",
        download: "/games/polarising/polarising.zip",

        embed: "/games/polarising/index.html",
        embedWidth: 1366,
        embedHeight: 768,
    },
    {
        slug: "metalforge",
        name: "The Metal Forge",
        studio: "quib-inc",
        tag: "school project, arcade",
        description:
        "Game made as a school project. Though metal lusts for destruction, you lust for profit. Massacre metal with their harvested materials, and profit from your endeavours.",
        cover: "/assets/images/metalforgetitle.png",

        itch: "https://keepchatting.itch.io/the-metal-forge",
        download: "/games/metalforge/metalforge.zip",

        embed: "/games/metalforge/index.html",
        embedWidth: 960,
        embedHeight: 768,
    },
    {
        slug: "thethreeboxes",
        name: "The Three Boxes",
        studio: "quib-inc",
        tag: "school project, escape rooms",
        description:
        "Game made as a school project. Navigate through various escape rooms, using three boxes as clues to success. Traverse through aged rooms and find your way to the surface.",
        cover: "/assets/images/threeboxestitle.png",

        itch: "https://keepchatting.itch.io/the-three-boxes",
        download: "/games/thethreeboxes/thethreeboxes.zip",

        embed: "/games/thethreeboxes/index.html",
        embedWidth: 960,
        embedHeight: 600,
    },
    {
        slug: "dropem",
        name: "Drop Em",
        studio: "quib-inc",
        tag: "prototype, online party",
        description:
        "An online party game where you try to push your friends into the rising lava! Use your vast moveset as well as powerups to weave around your friends and be the first to the top. Prototype — not many things are implemented yet.",
        cover: "/assets/images/dropem.png",

        itch: "https://keepchatting.itch.io/drop-em",
        download: "/games/dropem/dropem.zip",

        embed: "/games/dropem/index.html",
        embedWidth: 640,
        embedHeight: 360,
    },
    {
        slug: "darkness",
        name: "Into the Darkness",
        studio: "mediaocre-games",
        tag: "micro jam 046, night",
        description:
        "Game made for the Micro Jam 046: Night. You can only feel light; The dark is known to cause mirages...",
        cover: "/assets/images/darkness.png",

        itch: "https://kryspigames.itch.io/into-the-darkness",
        download: "/games/darkness/darkness.zip",

        embed: "/games/darkness/index.html",
        embedWidth: 1024,
        embedHeight: 576,
    },
    {
        slug: "undertemmodes",
        name: "Undertem Mode Selector",
        studio: "mediaocre-games",
        tag: "fangame, april fools",
        description:
        "Holds every Undertem April Fools mode currently released! Funddertem: A charming clicker game where you fund Tems so that they can finally go to Colleg and Universitat! Includes various unique characters from different games and AUs! More coming next year...",
        cover: "/assets/images/undertemmodes.png",
        gallery: [
            "/assets/images/funddertem-cover.png",
            "/assets/images/undertem-guards.png",
            "/assets/images/undertemtitle.png",
            "/assets/images/undertem-ruins-cover.webp"
        ],

        itch: "https://keepchatting.itch.io/funddertem",
        download: "/games/undertemmodes/undertemmodes.zip",

        embed: "/games/undertemmodes/index.html",
        embedWidth: 1344,
        embedHeight: 768,
    }
];

export function getGame(slug: string)
{
    return games.find((game) => game.slug === slug);
}