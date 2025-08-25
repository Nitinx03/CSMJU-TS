// assignment1.ts

// กำหนด Interface ของ Employee
interface Employee {
  id: string;
  name: string;
  position: string;
  salary: number;
}

// สร้างอาเรย์ employees 3 คน
const employees: Employee[] = [
  { id: "CS01", name: "Koko", position: "Developer", salary: 35000 },
  { id: "CS02", name: "Taete", position: "Designer", salary: 30000 },
  { id: "CS03", name: "Ballby", position: "Manager", salary: 45000 },
];

// ฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(e => e.name.toLowerCase() === name.toLowerCase());
}

// แสดงผลพนักงานทั้งหมด
console.log("All Employees:");
employees.forEach(e => {
  console.log(`- ${e.id}: ${e.name}, ${e.position}, Salary: ${e.salary}`);
});

// ทดลองค้นหาพนักงาน
const result = findEmployeeByName("Taete");
console.log("\nSearch Result:");
if (result) {
  console.log(result);
} else {
  console.log("Not Found");
}
