import { Temporal } from "@js-temporal/polyfill";
export interface Course {
    readonly id: string;
    title: string;
    capacity: number;
    startDate?: Temporal.PlainDate;
}
export declare function isCourse(value: unknown): value is Course;
export declare function parseCourse(raw: unknown): Course;
//# sourceMappingURL=course.model.d.ts.map