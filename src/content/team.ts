import type { TeamMember } from "@/types";

import sohailImg from "../../public/images/team/sohail-farooq.webp";
import mufeezImg from "../../public/images/team/mufeez-azeez.png";
import moizImg from "../../public/images/team/moiz-shahzad.png";

export const team: TeamMember[] = [
  { name: "Sohail Farooq", role: "Chairman", image: sohailImg, objectPosition: "center 0%" },
  { name: "Mufeez Azeez", role: "Chief Executive Officer", image: mufeezImg, objectPosition: "center 0%" },
  { name: "Moiz Shahzad", role: "Director", image: moizImg, objectPosition: "center 5%" },
];
