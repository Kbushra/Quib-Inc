import { ReactElement } from "react";
import { april_2026 } from "./devlogs/april-2026";
import { december_2026 } from "./devlogs/december-2026";
import { jan_feb_2026 } from "./devlogs/jan-feb-2026";
import { july_august_2026 } from "./devlogs/july-august-2026";

export type DevlogPost = {
  slug: string;
  date: string;
  title: string;
  tagline: string;
  body: ReactElement;
};

export const devlogs: DevlogPost[] = [december_2026, july_august_2026, april_2026, jan_feb_2026];