import { Temporal } from "@js-temporal/polyfill";

export interface EnrollmentRecord {
  readonly studentId: string;
  readonly courseCode: string;
  enrolledAt: Temporal.Instant;
}

export function isEnrollment(value: unknown): value is EnrollmentRecord {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const obj = value as Record<string, unknown>;
  return (
    "studentId" in obj &&
    "courseCode" in obj &&
    "enrolledAt" in obj &&
    typeof obj.studentId === "string" &&
    typeof obj.courseCode === "string" &&
    obj.enrolledAt instanceof Temporal.Instant
  );
}

export function parseEnrollment(raw: unknown): EnrollmentRecord {
  if (typeof raw !== "object" || raw === null) {
    throw new TypeError(
      `Expected an object, received ${raw === null ? "null" : typeof raw}`
    );
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.studentId !== "string") {
    throw new TypeError(
      `Expected studentId to be a string, received ${typeof obj.studentId}`
    );
  }
  if (typeof obj.courseCode !== "string") {
    throw new TypeError(
      `Expected courseCode to be a string, received ${typeof obj.courseCode}`
    );
  }
  const enrolledAt = obj.enrolledAt instanceof Temporal.Instant
    ? obj.enrolledAt
    : Temporal.Now.instant();
  return {
    studentId: obj.studentId,
    courseCode: obj.courseCode,
    enrolledAt: enrolledAt,
  };
}