import { z } from "zod";

export const gameSchema = z.object({
  players: z
    .array(
      z.object({
        name: z
          .string()
          .min(4, "Player name must be at least 4 characters")
          .max(50, "Player name must be less than 50 characters")
          .regex(
            /^[a-zA-Z0-9\s]+$/,
            "Player name can only contain letters, numbers, and spaces"
          ),
        score: z
          .number()
          .min(0, "Score cannot be negative")
          .max(1000, "Score cannot exceed 1000"),
        isAI: z.boolean().default(false),
      })
    )
    .length(2, "Exactly 2 players are required"),
  timer: z
    .number()
    .min(5, "Timer must be at least 5 seconds")
    .max(120, "Timer cannot exceed 120 seconds")
    .default(30),
});