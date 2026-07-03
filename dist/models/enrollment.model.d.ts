import { Temporal } from "@js-temporal/polyfill";
export interface EnrollmentRecord {
    readonly studentId: string;
    readonly courseCode: string;
    enrolledAt: Temporal.Instant;
}
export declare function isEnrollment(value: unknown): value is EnrollmentRecord;
export declare function parseEnrollment(raw: unknown): EnrollmentRecord;
//# sourceMappingURL=enrollment.model.d.ts.map