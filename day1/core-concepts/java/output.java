
// ## 7. Java Output-Based Questions


// Q1. Reference assignment


// class Student {
//     int age = 20;
// }

// public class Main {
//     public static void main(String[] args) {
//         Student s1 = new Student();
//         Student s2 = s1;

//         s2.age = 25;

//         System.out.println(s1.age);
//     }
// }


// Q2. Constructor overloading


// class Demo {
//     Demo() {
//         System.out.println("Default");
//     }

//     Demo(int x) {
//         System.out.println("Parameterized");
//     }
// }

// public class Main {
//     public static void main(String[] args) {
//         Demo d1 = new Demo();
//         Demo d2 = new Demo(10);
//     }
// }


// Q3. Instance and static variables


// class Counter {
//     int count = 0;
//     static int total = 0;

//     Counter() {
//         count++;
//         total++;
//     }
// }

// public class Main {
//     public static void main(String[] args) {
//         Counter c1 = new Counter();
//         Counter c2 = new Counter();

//         System.out.println(c1.count);
//         System.out.println(c2.count);
//         System.out.println(Counter.total);
//     }
// }


// Q4. Constructor chaining


// class Demo {
//     Demo() {
//         this(10);
//         System.out.println("A");
//     }

//     Demo(int x) {
//         System.out.println("B");
//     }
// }

// public class Main {
//     public static void main(String[] args) {
//         new Demo();
//     }
// }


// Q5. Variable shadowing


// class Test {
//     int x = 10;

//     Test(int x) {
//         x = x;
//     }

//     void print() {
//         System.out.println(x);
//     }
// }

// public class Main {
//     public static void main(String[] args) {
//         Test t = new Test(50);
//         t.print();
//     }
// }

