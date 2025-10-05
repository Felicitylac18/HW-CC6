// Step 2: Base class Employee
class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return `${this.name} works in the ${this.department} department.`;
  }
}

// Step 3: Subclass Manager extending Employee
class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department); // inherit name and department
    this.teamSize = teamSize;
  }

  // Override the describe() method
  describe() {
    return `${this.name} manages the ${this.department} department with a team of ${this.teamSize} people.`;
  }
}

// Step 5: Company class
class Company {
  constructor() {
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  listEmployees() {
    console.log("Company Employees:");
    this.employees.forEach(emp => {
      console.log(emp.describe());
    });
  }
}

// Step 4 & 6: Create instances and test
const emp1 = new Employee("Felicity", "Finance");
const emp2 = new Employee("Kaitlin", "Marketing");
const mgr1 = new Manager("Sarah", "Operations", 5);
const mgr2 = new Manager("Amanda", "HR", 3);

const myCompany = new Company();
myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mgr2);

myCompany.listEmployees();