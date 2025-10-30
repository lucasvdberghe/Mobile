interface Student {
    id: number;
    name: string;
    courses: Course[]
}

interface Course {
    id: number;
    name: string;
    description: string;
}