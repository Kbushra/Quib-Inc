import { Studio } from "./misc";

export type Track = {
  title: string;
  game: string;
  composer: string;
  youtube: string;
  studio: Studio;
};

export const tracks: Track[] = [
    {
        title: "Paper",
        game: "Polydraws",
        composer: "Dylan",
        youtube: "Rsk8uy1KByU",
        studio: "quib-inc",
    },
    {
        title: "Charging",
        game: "Charge Cycle",
        composer: "Dylan",
        youtube: "KpCpu4bzeLA",
        studio: "quib-inc",
    },
    {
        title: "Day, Night, Migration",
        game: "Nestkeeping",
        composer: "Dylan",
        youtube: "KUwOUs33suI",
        studio: "quib-inc",
    },
    {
        title: "Void, Polarity",
        game: "Black Hole White Hole",
        composer: "Aaqib",
        youtube: "hoYnwby-qZ4",
        studio: "quib-inc",
    },
    {
        title: "Bit Mental",
        game: "The Metal Forge",
        composer: "Dylan",
        youtube: "5IAEQNjjDwI",
        studio: "quib-inc",
    },
    {
        title: "Land of the Spirits",
        game: "Sweet Echos",
        composer: "YupamLT",
        youtube: "vA6jFMNnsRQ",
        studio: "quib-inc",
    },
    {
        title: "Polterheist",
        game: "Sweet Echos",
        composer: "YupamLT",
        youtube: "pJ6i4EYCpko",
        studio: "quib-inc",
    },
    {
        title: "Isolation",
        game: "Into the Darkness",
        composer: "Aaqib",
        youtube: "wlpSJbSUSRQ",
        studio: "mediaocre-games",
    },
    {
        title: "Ruins [wip]",
        game: "Undertem",
        composer: "Krys",
        youtube: "4a7et55J8xk",
        studio: "mediaocre-games",
    },
    {
        title: "Funding Spree",
        game: "Undertem (Funddertem mode)",
        composer: "Krys",
        youtube: "UQ11f9j9KiA",
        studio: "mediaocre-games",
    }
];