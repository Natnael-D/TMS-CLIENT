"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// TMS TypeScript Client
const polyfill_1 = require("@js-temporal/polyfill");
const student_model_1 = require("./models/student.model");
const course_model_1 = require("./models/course.model");
const enrollment_model_1 = require("./models/enrollment.model");
console.log("=== TMS TypeScript Client ===\n");
// ============================================
// TEST EXERCISE 2: Domain Models
// ============================================
console.log("=== EXERCISE 2: Domain Models ===");
// Create a student
const student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: polyfill_1.Temporal.Now.instant(),
};
console.log("Student created:", student);
// Test readonly - this should cause a compile error
// Uncomment to see the error:
// student.id = "STU-999"; // Error: Cannot assign to 'id' because it is a read-only property
// Test optional GPA
console.log("GPA (unsafe):", student.gpa?.toFixed(2)); // Safe access with ?.
console.log("GPA (with fallback):", student.gpa?.toFixed(2) ?? "Not yet graded");
console.log("\n");
// ============================================
// TEST EXERCISE 3: Type Guards
// ============================================
console.log("=== EXERCISE 3: Type Guards ===");
function processStudent(raw) {
    if ((0, student_model_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`✅ Student ${raw.name} GPA: ${gpaDisplay}`);
        return raw;
    }
    else {
        console.error("❌ Invalid student data received");
        return null;
    }
}
// Test with valid student data
const validStudentData = {
    id: "STU-001",
    name: "Hana Tadesse",
    gpa: 3.7,
};
console.log("Testing valid student data:");
processStudent(validStudentData);
// Test with invalid data
console.log("\nTesting invalid student data:");
processStudent(42);
console.log("\n");
// ============================================
// TEST EXERCISE 3B: parseStudent
// ============================================
console.log("=== EXERCISE 3B: parseStudent (Throwing) ===");
try {
    console.log("Parsing valid data:");
    const parsedStudent = (0, student_model_1.parseStudent)({
        id: "STU-002",
        name: "Abebe Kebede",
        gpa: 3.9,
    });
    console.log("✅ Parsed student:", parsedStudent);
}
catch (error) {
    console.error("❌ Error:", error);
}
try {
    console.log("\nParsing invalid data (id is number):");
    const parsedStudent = (0, student_model_1.parseStudent)({
        id: 42,
        name: "Test Student",
    });
}
catch (error) {
    console.error("❌ Error caught:", error instanceof Error ? error.message : error);
}
console.log("\n");
// ============================================
// TEST Course Model
// ============================================
console.log("=== Testing Course Model ===");
const courseData = {
    id: "CS-401",
    title: "Advanced C#",
    capacity: 30,
};
if ((0, course_model_1.isCourse)(courseData)) {
    console.log("✅ Valid course:", courseData);
}
try {
    const course = (0, course_model_1.parseCourse)(courseData);
    console.log("✅ Parsed course:", course);
}
catch (error) {
    console.error("❌ Error:", error);
}
console.log("\n");
// ============================================
// TEST Enrollment Model
// ============================================
console.log("=== Testing Enrollment Model ===");
const enrollmentData = {
    studentId: "STU-001",
    courseCode: "CS-401",
    enrolledAt: polyfill_1.Temporal.Now.instant(),
};
if ((0, enrollment_model_1.isEnrollment)(enrollmentData)) {
    console.log("✅ Valid enrollment:", enrollmentData);
}
try {
    const enrollment = (0, enrollment_model_1.parseEnrollment)(enrollmentData);
    console.log("✅ Parsed enrollment:", enrollment);
}
catch (error) {
    console.error("❌ Error:", error);
}
console.log("\n");
console.log("=== SESSION 1 CHECKPOINT COMPLETE ===");
console.log("✅ strict mode enabled with all flags");
console.log("✅ Three model files created (Student, Course, Enrollment)");
console.log("✅ Type guards working correctly");
console.log("✅ Parse functions throwing descriptive errors");
//# sourceMappingURL=index.js.map