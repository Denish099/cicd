import "@myorg/env/config";
import { PrismaClient } from "./generated/prisma/client";

export const prismaClient = new PrismaClient();
