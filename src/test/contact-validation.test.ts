import { describe, expect, it } from "vitest";

import { contactSubmissionSchema } from "@/lib/contact-validation";

const validSubmission = {
  name: "Mujahid Abdullah",
  email: "mujahidabdullah594@gmail.com",
  service: "Video Editing",
  subject: "A video project",
  message: "I would like to discuss a short-form editing project.",
};

describe("contact submission validation", () => {
  it.each(["name", "email", "service", "subject", "message"] as const)(
    "requires %s",
    (field) => {
      const result = contactSubmissionSchema.safeParse({ ...validSubmission, [field]: "" });

      expect(result.success).toBe(false);
    },
  );

  it("trims valid text and accepts the selected service", () => {
    const result = contactSubmissionSchema.safeParse({
      ...validSubmission,
      name: "  Mujahid Abdullah  ",
      subject: "  A video project  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Mujahid Abdullah");
      expect(result.data.subject).toBe("A video project");
    }
  });
});