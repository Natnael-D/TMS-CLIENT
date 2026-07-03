"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStudent = isStudent;
exports.parseStudent = parseStudent;
const polyfill_1 = require("@js-temporal/polyfill");
// Type Guard: Check if a value is a Student
function isStudent(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const obj = value;
    return ("id" in obj &&
        "name" in obj &&
        typeof obj.id === "string" &&
        typeof obj.name === "string");
}
// Parse function: Throws if invalid, returns Student if valid
function parseStudent(raw) {
    if (typeof raw !== "object" || raw === null) {
        throw new TypeError(`Expected an object, received ${raw === null ? "null" : typeof raw}`);
    }
    const obj = raw;
    if (typeof obj.id !== "string") {
        throw new TypeError(`Expected id to be a string, received ${typeof obj.id}`);
    }
    if (typeof obj.name !== "string") {
        throw new TypeError(`Expected name to be a string, received ${typeof obj.name}`);
    }
    return {
        id: obj.id,
        name: obj.name,
        enrollmentDate: polyfill_1.Temporal.Now.instant(),
        gpa: typeof obj.gpa === "number" ? obj.gpa : undefined,
    };
}
//# sourceMappingURL=student.model.js.map