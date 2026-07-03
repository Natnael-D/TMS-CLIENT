"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const polyfill_1 = require("@js-temporal/polyfill");
const student_model_js_1 = require("./models/student.model.js");
const student_model_js_2 = require("./models/student.model.js");
console.log("=== TMS TypeScript Client ===\n");
// ============================================
// TEST EXERCISE 2: Domain Models
// ============================================
console.log("=== EXERCISE 2: Domain Models ===");
const student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: polyfill_1.Temporal.Now.instant(),
};
console.log("Student created:", student);
// Try these - what does the compiler say?
// student.id = "STU-999"; // Uncomment to see error
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");
console.log("\n");
// ============================================
// TEST EXERCISE 3: Type Guards
// ============================================
console.log("=== EXERCISE 3: Type Guards ===");
function processStudent(raw) {
    if ((0, student_model_js_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
processStudent(42);
console.log("\n");
// ============================================
// TEST EXERCISE 3B: parseStudent
// ============================================
console.log("=== EXERCISE 3B: parseStudent (Throwing) ===");
console.log((0, student_model_js_2.parseStudent)({ id: "STU-001", name: "Hana" }));
try {
    (0, student_model_js_2.parseStudent)({ id: 42, name: "Test" });
}
catch (error) {
    console.error("Error caught:", error instanceof Error ? error.message : error);
}
console.log("\n");
console.log("=== SESSION 1 CHECKPOINT COMPLETE ===");
console.log("✅ strict mode enabled with all flags");
console.log("✅ Three model files created (Student, Course, Enrollment)");
console.log("✅ Type guards working correctly");
console.log("✅ Parse functions throwing descriptive errors");
//# sourceMappingURL=index.js.map