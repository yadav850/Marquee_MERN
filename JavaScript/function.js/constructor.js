function Student(Enrollment, name, Email, phone, address, course, year){
    this.Enrollment = Enrollment;
    this.name = name;
    this.Email = Email;
    this.phone = phone;
    this.address = address;
    this.course = course;
    this.year = year;
    this.updatename = function(name){
        this.name = name;
    }
}
const student1 = new Student(2403051050934, "Manish", "hamyadav850@gmail.com", 7079080380, "vadodara", "btech", 2026);
console.log(student1);
student1.updatename('ankaj');
console.log(student1.name);