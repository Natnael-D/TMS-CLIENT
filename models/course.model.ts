import { Temporal } from "@js-temporal/polyfill";

export interface Course {
  readonly id: string;
  title: string;
  capacity: number;
  startDate?: Temporal.PlainDate;
}

export function isCourse(value: unknown): value is Course {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const obj = value as Record<string, unknown>;
  return (
    "id" in obj &&
    "title" in obj &&
    "capacity" in obj &&
    typeof obj.id === "string" &&
    typeof obj.title === "string" &&
    typeof obj.capacity === "number"
  );
}

export function parseCourse(raw: unknown): Course {
  if (typeof raw !== "object" || raw === null) {
    throw new TypeError(
      `Expected an object, received ${raw === null ? "null" : typeof raw}`
    );
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.id !== "string") {
    throw new TypeError(
      `Expected id to be a string, received ${typeof obj.id}`
    );
  }
  if (typeof obj.title !== "string") {
    throw new TypeError(
      `Expected title to be a string, received ${typeof obj.title}`
    );
  }
  if (typeof obj.capacity !== "number") {
    throw new TypeError(
      `Expected capacity to be a number, received ${typeof obj.capacity}`
    );
  }
  return {
    id: obj.id,
    title: obj.title,
    capacity: obj.capacity,
    startDate: obj.startDate as Temporal.PlainDate | undefined,
  };
}