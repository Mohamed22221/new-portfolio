import { createCn } from "cn/config";

// Registers the custom theme tokens so conflicting classes resolve correctly.
// Add new custom radius, shadow or text-size tokens here too.
export const cn = createCn({
  extend: {
    theme: {
      radius: ["card", "pill"],
      shadow: ["offset", "offset-sm", "marker"],
      text: [
        "display",
        "mobile-title",
        "hero-greeting",
        "hero-role",
        "title",
        "section",
        "card-title",
        "body",
        "action",
        "label",
      ],
    },
  },
});
