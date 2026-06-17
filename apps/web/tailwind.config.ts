import designSystemPreset from "@erp/design-system/tailwind.preset";
import type { Config } from "tailwindcss";

export default {
  presets: [designSystemPreset],
  content: [
    "./src/**/*.{ts,tsx}",
    "../../packages/design-system/src/**/*.{ts,tsx}"
  ]
} satisfies Config;
