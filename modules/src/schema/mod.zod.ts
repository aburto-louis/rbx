import { z } from "zod"

export const zId = z.int().positive("Invalid ID: Must be positive.")
