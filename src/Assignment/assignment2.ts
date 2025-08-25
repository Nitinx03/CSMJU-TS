// assignment2.ts

// กำหนดคลาส Course
class Course {
  constructor(public title: string, public grade: number) {}
}

// กำหนดคลาส Student
class Student {
  studentID: string;
  name: string;
  courses: Course[];

  constructor(studentID: string, name: string) {
    this.studentID = studentID;
    this.name = name;
    this.courses = [];
  }

  // เพิ่มรายวิชาใหม่
  addCourse(course: Course): void {
    this.courses.push(course);
  }

  // คำนวณเกรดเฉลี่ย
  getAverage(): number {
    const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
    return total / this.courses.length;
  }

  // แสดงผลข้อมูลนักศึกษา
  showInfo(): void {
    console.log(`\nStudent: ${this.name} (${this.studentID})`);
    this.courses.forEach(c => console.log(`- ${c.title}: ${c.grade}`));
    console.log(`Average Grade: ${this.getAverage().toFixed(2)}`);
  }
}

// -----------------------------
// การทำงานหลัก
// -----------------------------

// กำหนดนักศึกษา 3 คน คนละ 4 วิชา
const s1 = new Student("64001", "Ann");
s1.addCourse(new Course("Math", 3.5));
s1.addCourse(new Course("English", 3.0));
s1.addCourse(new Course("Science", 2.5));
s1.addCourse(new Course("Programming", 4.0));

const s2 = new Student("64002", "Bob");
s2.addCourse(new Course("Math", 2.0));
s2.addCourse(new Course("English", 3.0));
s2.addCourse(new Course("Science", 3.5));
s2.addCourse(new Course("Programming", 3.0));

const s3 = new Student("64003", "Charlie");
s3.addCourse(new Course("Math", 4.0));
s3.addCourse(new Course("English", 3.5));
s3.addCourse(new Course("Science", 3.0));
s3.addCourse(new Course("Programming", 3.5));

// แสดงผลข้อมูลนักศึกษาทุกคน
s1.showInfo();
s2.showInfo();
s3.showInfo();

// เพิ่มรายวิชาใหม่คนละ 1 วิชา
s1.addCourse(new Course("Database", 3.0));
s2.addCourse(new Course("Database", 3.5));
s3.addCourse(new Course("Database", 4.0));

// แสดงผลใหม่
console.log("\nAfter adding new course:");
s1.showInfo();
s2.showInfo();
s3.showInfo();
