import { LUNCH_ITEMS } from "./lunch";
import { KUROBUTA_ITEMS } from "./kurobuta";
import { KOKUSAN_ITEMS } from "./kokusan";
import { SIDE_ITEMS } from "./side";
import { ALCOHOL_ITEMS } from "./alcohol";
import { SOFTDRINK_ITEMS } from "./softdrink";

export const FULL_MENU_ITEMS = [
  ...LUNCH_ITEMS,
  ...KUROBUTA_ITEMS,
  ...KOKUSAN_ITEMS,
  ...SIDE_ITEMS,
  ...ALCOHOL_ITEMS,
  ...SOFTDRINK_ITEMS,
];