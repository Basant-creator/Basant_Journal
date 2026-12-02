import type { StaticImageData } from "next/image";
import bobai from "@/public/work/bobai.jpg";
import cartograph from "@/public/work/cartograph.jpg";
import onsight from "@/public/work/onsight.jpg";
import strata from "@/public/work/strata.jpg";
import tuneit from "@/public/work/tuneit.jpg";

/* Each project's own front page, by project id; a contribution's, by its id. */
export const SHOTS: Record<string, StaticImageData> = { strata, tuneit, onsight, bobai, cartograph };
