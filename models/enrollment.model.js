"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isEnrollment = isEnrollment;
exports.parseEnrollment = parseEnrollment;
const polyfill_1 = require("@js-temporal/polyfill");
// Type Guard: Check if a value is an EnrollmentRecord
function isEnrollment(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const obj = value;
    return ("studentId" in obj &&
        "courseCode" in obj &&
        "enrolledAt" in obj &&
        typeof obj.studentId === "string" &&
        typeof obj.courseCode === "string" &&
        obj.enrolledAt instanceof polyfill_1.Temporal.Instant);
}
// Parse function: Throws if invalid, returns EnrollmentRecord if valid
function parseEnrollment(raw) {
    if (typeof raw !== "object" || raw === null) {
        throw new TypeError(`Expected an object, received ${raw === null ? "null" : typeof raw}`);
    }
    const obj = raw;
    if (typeof obj.studentId !== "string") {
        throw new TypeError(`Expected studentId to be a string, received ${typeof obj.studentId}`);
    }
    if (typeof obj.courseCode !== "string") {
        throw new TypeError(`Expected courseCode to be a string, received ${typeof obj.courseCode}`);
    }
    // For simplicity, we'll create a new Temporal.Instant
    // In production, you'd parse the date string from the API
    const enrolledAt = obj.enrolledAt instanceof polyfill_1.Temporal.Instant
        ? obj.enrolledAt
        : polyfill_1.Temporal.Now.instant();
    return {
        studentId: obj.studentId,
        courseCode: obj.courseCode,
        enrolledAt: enrolledAt,
    };
}
//# sourceMappingURL=enrollment.model.js.map