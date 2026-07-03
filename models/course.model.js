"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCourse = isCourse;
exports.parseCourse = parseCourse;
const polyfill_1 = require("@js-temporal/polyfill");
// Type Guard: Check if a value is a Course
function isCourse(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const obj = value;
    return ("id" in obj &&
        "title" in obj &&
        "capacity" in obj &&
        typeof obj.id === "string" &&
        typeof obj.title === "string" &&
        typeof obj.capacity === "number");
}
// Parse function: Throws if invalid, returns Course if valid
function parseCourse(raw) {
    if (typeof raw !== "object" || raw === null) {
        throw new TypeError(`Expected an object, received ${raw === null ? "null" : typeof raw}`);
    }
    const obj = raw;
    if (typeof obj.id !== "string") {
        throw new TypeError(`Expected id to be a string, received ${typeof obj.id}`);
    }
    if (typeof obj.title !== "string") {
        throw new TypeError(`Expected title to be a string, received ${typeof obj.title}`);
    }
    if (typeof obj.capacity !== "number") {
        throw new TypeError(`Expected capacity to be a number, received ${typeof obj.capacity}`);
    }
    return {
        id: obj.id,
        title: obj.title,
        capacity: obj.capacity,
        startDate: obj.startDate,
    };
}
//# sourceMappingURL=course.model.js.map