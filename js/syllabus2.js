/* Academy tracks for Java, C# and Swift. Same row format as syllabus.js: title ¦ intel ¦ code ¦ output
   ¶ is a line break, ~ is a backtick in the intel text. In the code column "@m " wraps the lines in a main method
   (Java, C#), lifting any import / using lines above the class. */
(() => {
const r = String.raw;

const wrap = {
  java: body => {
    const lines = body.split('¶'), top = lines.filter(l => /^import /.test(l)), rest = lines.filter(l => !/^import /.test(l));
    return (top.length ? top.join('¶') + '¶¶' : '') +
      'public class Main {¶    public static void main(String[] args) {¶' + rest.map(l => '        ' + l).join('¶') + '¶    }¶}';
  },
  cs: body => {
    const lines = body.split('¶'), top = lines.filter(l => /^using [\w.]+;$/.test(l)), rest = lines.filter(l => !/^using [\w.]+;$/.test(l));
    return ['using System;'].concat(top).join('¶') + '¶¶class Program¶{¶    static void Main()¶    {¶' + rest.map(l => '        ' + l).join('¶') + '¶    }¶}';
  }
};

const rows = (l, t) => t.trim().split('\n').map(line => {
  const f = line.split(' ¦ ');
  let code = f[2];
  if (code.startsWith('@m ')) code = wrap[l](code.slice(3));
  return [f[0], f[1].replace(/~/g, '`'), code.replace(/¶/g, '\n'), (f[3] || '').replace(/¶/g, '\n')];
});
const lang = (key, label, ext, dot, name, d, t) => { CL.syl[key] = { label, ext, dot, S: [[name, d, rows(key, t)]] }; };
const sec = (key, name, d, t) => CL.syl[key].S.push([name, d, rows(key, t)]);

/* ================= Java ================= */
lang('java', 'Java', 'java', '#d6382c', 'Java Tutorial', 'B', r`
Hello World ¦ Every Java program lives in a ~class~. Execution starts at ~main~. ¦ @m System.out.println("Hello World!"); ¦ Hello World!
Comments ¦ ~//~ comments out one line. ~/* */~ can span several. ¦ @m // this line is ignored¶System.out.println("Hi"); /* so is this */ ¦ Hi
Variables ¦ Name the type first, then the variable: ~int age = 20;~. ¦ @m int age = 20;¶String name = "Ada";¶System.out.println(name + " is " + age); ¦ Ada is 20
Data Types ¦ ~double~ holds decimals, ~char~ one letter and ~boolean~ true or false. ¦ @m double price = 9.5;¶char grade = 'A';¶boolean ok = true;¶System.out.println(price + " " + grade + " " + ok); ¦ 9.5 A true
Operators ¦ ~%~ is the remainder and ~++~ adds one. ¦ @m int a = 7;¶a++;¶System.out.println(a + " " + (a % 3)); ¦ 8 2
Strings ¦ A ~String~ is an object with methods such as ~length()~. ¦ @m String s = "Hello";¶System.out.println(s.length() + " " + s.toUpperCase()); ¦ 5 HELLO
Math ¦ The ~Math~ class has ~max~, ~min~ and ~sqrt~. ¦ @m System.out.println(Math.max(3, 9) + " " + Math.sqrt(16)); ¦ 9 4.0
if...else ¦ ~if~ runs a block when its test is true, ~else~ when it is not. ¦ @m int wpm = 72;¶if (wpm >= 60) {¶    System.out.println("Fast");¶} else {¶    System.out.println("Warm up");¶} ¦ Fast
switch ¦ ~switch~ picks a ~case~. ~break~ stops it falling through. ¦ @m int day = 2;¶switch (day) {¶    case 1:¶        System.out.println("Mon");¶        break;¶    case 2:¶        System.out.println("Tue");¶        break;¶    default:¶        System.out.println("Other");¶} ¦ Tue
while Loop ¦ ~while~ repeats as long as its test is true. ¦ @m int n = 3;¶while (n > 0) {¶    System.out.println(n);¶    n--;¶} ¦ 3¶2¶1
for Loop ¦ ~for~ sets a counter, a test and a step in one line. ¦ @m for (int i = 1; i <= 3; i++) {¶    System.out.println(i);¶} ¦ 1¶2¶3
break & continue ¦ ~continue~ skips one pass and ~break~ leaves the loop. ¦ @m for (int i = 1; i <= 5; i++) {¶    if (i == 2) continue;¶    if (i == 4) break;¶    System.out.println(i);¶} ¦ 1¶3
Arrays ¦ An array holds several values of one type, counted from ~[0]~. ¦ @m int[] nums = {4, 8, 15};¶System.out.println(nums[0] + " " + nums.length); ¦ 4 3`);

sec('java', 'Java Methods & OOP', 'I', r`
Methods ¦ A method is a named block of code. ~static~ lets ~main~ call it directly. ¦ public class Main {¶    static int add(int a, int b) {¶        return a + b;¶    }¶¶    public static void main(String[] args) {¶        System.out.println(add(2, 3));¶    }¶} ¦ 5
Method Overloading ¦ Same name, different parameter types. ¦ public class Main {¶    static int twice(int n) {¶        return n * 2;¶    }¶¶    static double twice(double n) {¶        return n * 2.0;¶    }¶¶    public static void main(String[] args) {¶        System.out.println(twice(4) + " " + twice(1.5));¶    }¶} ¦ 8 3.0
Recursion ¦ A method can call itself until a base case stops it. ¦ public class Main {¶    static int fact(int n) {¶        if (n <= 1) return 1;¶        return n * fact(n - 1);¶    }¶¶    public static void main(String[] args) {¶        System.out.println(fact(4));¶    }¶} ¦ 24
Classes & Objects ¦ A class is a blueprint. ~new~ builds an object from it. ¦ class Car {¶    int speed = 120;¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Car c = new Car();¶        System.out.println(c.speed);¶    }¶} ¦ 120
Constructors ¦ A constructor shares the class name and runs on ~new~. ¦ class Dog {¶    String name;¶¶    Dog(String n) {¶        name = n;¶    }¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Dog d = new Dog("Rex");¶        System.out.println(d.name);¶    }¶} ¦ Rex
Encapsulation ¦ ~private~ hides a field. Public getters and setters control access. ¦ class Box {¶    private int width = 3;¶¶    int getWidth() {¶        return width;¶    }¶¶    void setWidth(int w) {¶        width = w;¶    }¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Box b = new Box();¶        b.setWidth(7);¶        System.out.println(b.getWidth());¶    }¶} ¦ 7
Inheritance ¦ ~extends~ lets a class reuse another class's members. ¦ class Animal {¶    void eat() {¶        System.out.println("Eating");¶    }¶}¶¶class Dog extends Animal {}¶¶public class Main {¶    public static void main(String[] args) {¶        new Dog().eat();¶    }¶} ¦ Eating
Polymorphism ¦ A child class can ~@Override~ a parent method. ¦ class Animal {¶    void speak() {¶        System.out.println("...");¶    }¶}¶¶class Cat extends Animal {¶    @Override¶    void speak() {¶        System.out.println("Meow");¶    }¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Animal a = new Cat();¶        a.speak();¶    }¶} ¦ Meow
Interfaces ¦ An ~interface~ lists methods a class promises to ~implement~. ¦ interface Shape {¶    double area();¶}¶¶class Square implements Shape {¶    double side;¶¶    Square(double s) {¶        side = s;¶    }¶¶    public double area() {¶        return side * side;¶    }¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Shape s = new Square(3);¶        System.out.println(s.area());¶    }¶} ¦ 9.0`);

sec('java', 'Java Collections & Errors', 'A', r`
ArrayList ¦ ~ArrayList~ is a resizable list from ~java.util~. ¦ @m import java.util.ArrayList;¶ArrayList<String> names = new ArrayList<>();¶names.add("Ada");¶names.add("Linus");¶System.out.println(names.get(0) + " " + names.size()); ¦ Ada 2
HashMap ¦ A ~HashMap~ stores key and value pairs. ¦ @m import java.util.HashMap;¶HashMap<String, Integer> scores = new HashMap<>();¶scores.put("Ada", 82);¶System.out.println(scores.get("Ada")); ¦ 82
try...catch ¦ ~try~ runs risky code. ~catch~ handles the error it throws. ¦ @m int[] a = new int[2];¶try {¶    a[5] = 1;¶} catch (Exception e) {¶    System.out.println("Oops");¶} ¦ Oops
Lambda & forEach ¦ ~n -> n * 2~ is a short function you can hand to a method. ¦ @m import java.util.List;¶List<Integer> nums = List.of(1, 2, 3);¶nums.forEach(n -> System.out.println(n * 2)); ¦ 2¶4¶6
Enums ¦ An ~enum~ is a fixed set of named values. ¦ enum Level {¶    LOW, MID, HIGH¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Level l = Level.HIGH;¶        System.out.println(l + " " + l.ordinal());¶    }¶} ¦ HIGH 2
Streams ¦ A stream filters, maps and adds up values without a hand-written loop. ¦ @m import java.util.List;¶List<Integer> nums = List.of(1, 2, 3, 4);¶int sum = nums.stream().filter(n -> n % 2 == 0).mapToInt(n -> n).sum();¶System.out.println(sum); ¦ 6`);

sec('java', 'Java Challenges', 'C', r`
Challenge: Sum Array ¦ Loop through an array and add as you go. ¦ @m int[] a = {1, 2, 3, 4};¶int sum = 0;¶for (int n : a) {¶    sum += n;¶}¶System.out.println(sum); ¦ 10
Challenge: Reverse String ¦ ~StringBuilder~ has a ready-made ~reverse()~. ¦ @m String s = "abc";¶String r = new StringBuilder(s).reverse().toString();¶System.out.println(r); ¦ cba
Challenge: Fibonacci ¦ Each number is the sum of the two before it. ¦ @m int a = 0, b = 1;¶for (int i = 0; i < 6; i++) {¶    System.out.println(a);¶    int next = a + b;¶    a = b;¶    b = next;¶} ¦ 0¶1¶1¶2¶3¶5
Challenge: Player Class ¦ Build a class with data, a constructor and a method. ¦ class Player {¶    int wpm;¶¶    Player(int w) {¶        wpm = w;¶    }¶¶    boolean fast() {¶        return wpm > 60;¶    }¶}¶¶public class Main {¶    public static void main(String[] args) {¶        Player p = new Player(82);¶        System.out.println(p.fast());¶    }¶} ¦ true`);

/* ================= C# ================= */
lang('cs', 'C#', 'cs', '#9b4f96', 'C# Tutorial', 'B', r`
Hello World ¦ ~using System;~ gives access to ~Console~. Execution starts at ~Main~. ¦ @m Console.WriteLine("Hello World!"); ¦ Hello World!
Comments ¦ ~//~ comments out one line. ~/* */~ can span several. ¦ @m // this line is ignored¶Console.WriteLine("Hi"); /* so is this */ ¦ Hi
Variables ¦ Name the type first, then the variable: ~int age = 20;~. ¦ @m int age = 20;¶string name = "Ada";¶Console.WriteLine(name + " is " + age); ¦ Ada is 20
Data Types ¦ ~double~ holds decimals, ~char~ one letter and ~bool~ true or false. ¦ @m double price = 9.5;¶char grade = 'A';¶bool ok = true;¶Console.WriteLine(price + " " + grade + " " + ok); ¦ 9.5 A True
String Interpolation ¦ ~$"..."~ drops variables straight into a string with ~{ }~. ¦ @m string name = "Ada";¶int wpm = 82;¶Console.WriteLine($"{name}: {wpm} WPM"); ¦ Ada: 82 WPM
Operators ¦ ~%~ is the remainder and ~++~ adds one. ¦ @m int a = 7;¶a++;¶Console.WriteLine(a + " " + a % 3); ¦ 8 2
Strings ¦ A ~string~ has properties like ~Length~ and methods like ~ToUpper()~. ¦ @m string s = "Hello";¶Console.WriteLine(s.Length + " " + s.ToUpper()); ¦ 5 HELLO
Math ¦ The ~Math~ class has ~Max~, ~Min~ and ~Sqrt~. ¦ @m Console.WriteLine(Math.Max(3, 9) + " " + Math.Sqrt(16)); ¦ 9 4
if...else ¦ ~if~ runs a block when its test is true, ~else~ when it is not. ¦ @m int wpm = 72;¶if (wpm >= 60)¶{¶    Console.WriteLine("Fast");¶}¶else¶{¶    Console.WriteLine("Warm up");¶} ¦ Fast
switch ¦ ~switch~ picks a ~case~. C# needs a ~break~ at the end of each one. ¦ @m int day = 2;¶switch (day)¶{¶    case 1:¶        Console.WriteLine("Mon");¶        break;¶    case 2:¶        Console.WriteLine("Tue");¶        break;¶    default:¶        Console.WriteLine("Other");¶        break;¶} ¦ Tue
while Loop ¦ ~while~ repeats as long as its test is true. ¦ @m int n = 3;¶while (n > 0)¶{¶    Console.WriteLine(n);¶    n--;¶} ¦ 3¶2¶1
for Loop ¦ ~for~ sets a counter, a test and a step in one line. ¦ @m for (int i = 1; i <= 3; i++)¶{¶    Console.WriteLine(i);¶} ¦ 1¶2¶3
foreach Loop ¦ ~foreach~ visits every item of an array or list. ¦ @m string[] names = { "Ada", "Linus" };¶foreach (string n in names)¶{¶    Console.WriteLine(n);¶} ¦ Ada¶Linus
Arrays ¦ An array holds several values of one type, counted from ~[0]~. ¦ @m int[] nums = { 4, 8, 15 };¶Console.WriteLine(nums[0] + " " + nums.Length); ¦ 4 3`);

sec('cs', 'C# Methods & OOP', 'I', r`
Methods ¦ A method is a named block of code. ~static~ lets ~Main~ call it directly. ¦ using System;¶¶class Program¶{¶    static int Add(int a, int b)¶    {¶        return a + b;¶    }¶¶    static void Main()¶    {¶        Console.WriteLine(Add(2, 3));¶    }¶} ¦ 5
Method Overloading ¦ Same name, different parameter types. ¦ using System;¶¶class Program¶{¶    static int Twice(int n)¶    {¶        return n * 2;¶    }¶¶    static double Twice(double n)¶    {¶        return n * 2.0;¶    }¶¶    static void Main()¶    {¶        Console.WriteLine(Twice(4) + " " + Twice(1.5));¶    }¶} ¦ 8 3
Recursion ¦ A method can call itself until a base case stops it. ¦ using System;¶¶class Program¶{¶    static int Fact(int n)¶    {¶        if (n <= 1) return 1;¶        return n * Fact(n - 1);¶    }¶¶    static void Main()¶    {¶        Console.WriteLine(Fact(4));¶    }¶} ¦ 24
Classes & Objects ¦ A class is a blueprint. ~new~ builds an object from it. ¦ using System;¶¶class Car¶{¶    public int Speed = 120;¶}¶¶class Program¶{¶    static void Main()¶    {¶        Car c = new Car();¶        Console.WriteLine(c.Speed);¶    }¶} ¦ 120
Constructors ¦ A constructor shares the class name and runs on ~new~. ¦ using System;¶¶class Dog¶{¶    public string Name;¶¶    public Dog(string name)¶    {¶        Name = name;¶    }¶}¶¶class Program¶{¶    static void Main()¶    {¶        Dog d = new Dog("Rex");¶        Console.WriteLine(d.Name);¶    }¶} ¦ Rex
Properties ¦ ~{ get; set; }~ makes a field with built-in access methods. ¦ using System;¶¶class Player¶{¶    public int Wpm { get; set; }¶}¶¶class Program¶{¶    static void Main()¶    {¶        Player p = new Player();¶        p.Wpm = 82;¶        Console.WriteLine(p.Wpm);¶    }¶} ¦ 82
Inheritance ¦ ~class Dog : Animal~ reuses another class's members. ¦ using System;¶¶class Animal¶{¶    public void Eat()¶    {¶        Console.WriteLine("Eating");¶    }¶}¶¶class Dog : Animal {}¶¶class Program¶{¶    static void Main()¶    {¶        new Dog().Eat();¶    }¶} ¦ Eating
Polymorphism ¦ ~virtual~ lets a child class ~override~ a parent method. ¦ using System;¶¶class Animal¶{¶    public virtual void Speak()¶    {¶        Console.WriteLine("...");¶    }¶}¶¶class Cat : Animal¶{¶    public override void Speak()¶    {¶        Console.WriteLine("Meow");¶    }¶}¶¶class Program¶{¶    static void Main()¶    {¶        Animal a = new Cat();¶        a.Speak();¶    }¶} ¦ Meow
Interfaces ¦ An ~interface~ lists members a class promises to provide. ¦ using System;¶¶interface IShape¶{¶    double Area();¶}¶¶class Square : IShape¶{¶    public double Side;¶¶    public double Area()¶    {¶        return Side * Side;¶    }¶}¶¶class Program¶{¶    static void Main()¶    {¶        IShape s = new Square { Side = 3 };¶        Console.WriteLine(s.Area());¶    }¶} ¦ 9`);

sec('cs', 'C# Collections & Errors', 'A', r`
List ¦ ~List<T>~ is a resizable list from ~System.Collections.Generic~. ¦ @m using System.Collections.Generic;¶List<string> names = new List<string>();¶names.Add("Ada");¶names.Add("Linus");¶Console.WriteLine(names[0] + " " + names.Count); ¦ Ada 2
Dictionary ¦ A ~Dictionary~ stores key and value pairs. ¦ @m using System.Collections.Generic;¶var scores = new Dictionary<string, int>();¶scores["Ada"] = 82;¶Console.WriteLine(scores["Ada"]); ¦ 82
try...catch ¦ ~try~ runs risky code. ~catch~ handles the error it throws. ¦ @m int[] a = new int[2];¶try¶{¶    a[5] = 1;¶}¶catch (Exception)¶{¶    Console.WriteLine("Oops");¶} ¦ Oops
Lambda ¦ ~n => n * 2~ is a short function. ~Func~ holds it in a variable. ¦ @m Func<int, int> twice = n => n * 2;¶Console.WriteLine(twice(4)); ¦ 8
LINQ ¦ ~Where~ filters a collection without a hand-written loop. ¦ @m using System.Linq;¶int[] nums = { 1, 2, 3, 4 };¶var evens = nums.Where(n => n % 2 == 0);¶Console.WriteLine(string.Join(",", evens)); ¦ 2,4
Enums ¦ An ~enum~ is a fixed set of named values. ¦ using System;¶¶enum Level¶{¶    Low,¶    Mid,¶    High¶}¶¶class Program¶{¶    static void Main()¶    {¶        Level l = Level.High;¶        Console.WriteLine(l + " " + (int)l);¶    }¶} ¦ High 2`);

sec('cs', 'C# Challenges', 'C', r`
Challenge: Sum Array ¦ Loop through an array and add as you go. ¦ @m int[] a = { 1, 2, 3, 4 };¶int sum = 0;¶foreach (int n in a)¶{¶    sum += n;¶}¶Console.WriteLine(sum); ¦ 10
Challenge: Reverse String ¦ Turn the string into a ~char~ array, reverse it, then build a new string. ¦ @m char[] c = "abc".ToCharArray();¶Array.Reverse(c);¶Console.WriteLine(new string(c)); ¦ cba
Challenge: Fibonacci ¦ Each number is the sum of the two before it. ¦ @m int a = 0, b = 1;¶for (int i = 0; i < 6; i++)¶{¶    Console.WriteLine(a);¶    int next = a + b;¶    a = b;¶    b = next;¶} ¦ 0¶1¶1¶2¶3¶5
Challenge: Player Class ¦ Build a class with data, a constructor and a method. ¦ using System;¶¶class Player¶{¶    public int Wpm;¶¶    public Player(int wpm)¶    {¶        Wpm = wpm;¶    }¶¶    public bool Fast()¶    {¶        return Wpm > 60;¶    }¶}¶¶class Program¶{¶    static void Main()¶    {¶        Player p = new Player(82);¶        Console.WriteLine(p.Fast());¶    }¶} ¦ True`);

/* ================= Swift ================= */
lang('swift', 'Swift', 'swift', '#fa7343', 'Swift Tutorial', 'B', r`
Hello World ¦ ~print()~ writes a line to the console. ¦ print("Hello World!") ¦ Hello World!
Comments ¦ ~//~ comments out one line. ~/* */~ can span several. ¦ // this line is ignored¶print("Hi") /* so is this */ ¦ Hi
Constants & Variables ¦ ~let~ never changes. ~var~ can change. ¦ let name = "Ada"¶var age = 20¶age += 1¶print(name, age) ¦ Ada 21
Data Types ¦ Swift infers types, or you can name one with ~: Type~. ¦ let price: Double = 9.5¶let grade: Character = "A"¶let ok: Bool = true¶print(price, grade, ok) ¦ 9.5 A true
String Interpolation ¦ ~\( )~ drops a value straight into a string. ¦ let name = "Ada"¶let wpm = 82¶print("\(name): \(wpm) WPM") ¦ Ada: 82 WPM
Operators ¦ ~%~ is the remainder and ~+=~ adds in place. ¦ var a = 7¶a += 1¶print(a, a % 3) ¦ 8 2
Strings ¦ A ~String~ has properties like ~count~ and methods like ~uppercased()~. ¦ let s = "Hello"¶print(s.count, s.uppercased()) ¦ 5 HELLO
Optionals ¦ A ~?~ type may hold a value or ~nil~. ~??~ gives a fallback. ¦ let n: Int? = Int("42")¶print(n ?? 0) ¦ 42
if...else ¦ Swift tests need no parentheses, but the braces are required. ¦ let wpm = 72¶if wpm >= 60 {¶    print("Fast")¶} else {¶    print("Warm up")¶} ¦ Fast
switch ¦ A ~switch~ must cover every case, and no case falls through. ¦ let day = 2¶switch day {¶case 1:¶    print("Mon")¶case 2:¶    print("Tue")¶default:¶    print("Other")¶} ¦ Tue
for-in Loop ¦ ~1...3~ is a closed range that includes both ends. ¦ for i in 1...3 {¶    print(i)¶} ¦ 1¶2¶3
while Loop ¦ ~while~ repeats as long as its test is true. ¦ var n = 3¶while n > 0 {¶    print(n)¶    n -= 1¶} ¦ 3¶2¶1
break & continue ¦ ~continue~ skips one pass and ~break~ leaves the loop. ¦ for i in 1...5 {¶    if i == 2 { continue }¶    if i == 4 { break }¶    print(i)¶} ¦ 1¶3
Arrays ¦ Arrays are ordered and count from ~[0]~. ¦ var nums = [4, 8, 15]¶nums.append(16)¶print(nums[0], nums.count) ¦ 4 4
Dictionaries ¦ A dictionary maps keys to values. A lookup returns an optional. ¦ let scores = ["Ada": 82, "Linus": 75]¶print(scores["Ada"] ?? 0) ¦ 82`);

sec('swift', 'Swift Functions & Types', 'I', r`
Functions ¦ ~func~ declares one. ~->~ names the return type. ¦ func add(_ a: Int, _ b: Int) -> Int {¶    return a + b¶}¶¶print(add(2, 3)) ¦ 5
Argument Labels ¦ A label makes the call read like a sentence. ¦ func greet(person: String) -> String {¶    return "Hi " + person¶}¶¶print(greet(person: "Ada")) ¦ Hi Ada
Closures ¦ A closure is a function without a name. ¦ let twice = { (n: Int) -> Int in¶    return n * 2¶}¶¶print(twice(4)) ¦ 8
map & filter ¦ ~$0~ is the first argument of a short closure. ¦ let nums = [1, 2, 3, 4]¶let evens = nums.filter { $0 % 2 == 0 }¶print(evens.map { $0 * 10 }) ¦ [20, 40]
Structs ¦ A ~struct~ groups values and gets an initializer for free. ¦ struct Player {¶    var wpm: Int¶}¶¶let p = Player(wpm: 82)¶print(p.wpm) ¦ 82
Classes ¦ A ~class~ is a reference type: copies share one object. ¦ class Car {¶    var speed = 120¶}¶¶let c = Car()¶print(c.speed) ¦ 120
Initializers ¦ ~init~ sets up a new instance. ¦ class Dog {¶    var name: String¶¶    init(name: String) {¶        self.name = name¶    }¶}¶¶let d = Dog(name: "Rex")¶print(d.name) ¦ Rex
Inheritance ¦ A class can inherit from one parent with ~: Parent~. ¦ class Animal {¶    func eat() {¶        print("Eating")¶    }¶}¶¶class Dog: Animal {}¶¶Dog().eat() ¦ Eating
Polymorphism ¦ ~override~ replaces a parent method. ¦ class Animal {¶    func speak() {¶        print("...")¶    }¶}¶¶class Cat: Animal {¶    override func speak() {¶        print("Meow")¶    }¶}¶¶let a: Animal = Cat()¶a.speak() ¦ Meow
Enums ¦ An ~enum~ is a fixed set of named values. ¦ enum Level {¶    case low, mid, high¶}¶¶let l = Level.high¶print(l) ¦ high
Protocols ¦ A ~protocol~ lists what a type must provide. ¦ protocol Shape {¶    func area() -> Double¶}¶¶struct Square: Shape {¶    var side: Double¶¶    func area() -> Double {¶        return side * side¶    }¶}¶¶print(Square(side: 3).area()) ¦ 9.0`);

sec('swift', 'Swift Safety & Challenges', 'A', r`
if let ¦ ~if let~ unwraps an optional only when it holds a value. ¦ let text: String? = "Ada"¶if let name = text {¶    print(name)¶} ¦ Ada
guard ¦ ~guard~ leaves early when a test fails. ¦ func check(_ n: Int?) {¶    guard let n = n else {¶        print("none")¶        return¶    }¶    print(n)¶}¶¶check(nil)¶check(5) ¦ none¶5
Error Handling ¦ ~throw~ raises an error. ~do~ and ~catch~ handle it. ¦ enum Fail: Error {¶    case oops¶}¶¶func risky() throws {¶    throw Fail.oops¶}¶¶do {¶    try risky()¶} catch {¶    print("Caught")¶} ¦ Caught
Extensions ¦ ~extension~ adds methods to a type that already exists. ¦ extension Int {¶    func doubled() -> Int {¶        return self * 2¶    }¶}¶¶print(5.doubled()) ¦ 10`);

sec('swift', 'Swift Challenges', 'C', r`
Challenge: Sum Array ¦ Loop through an array and add as you go. ¦ let nums = [1, 2, 3, 4]¶var sum = 0¶for n in nums {¶    sum += n¶}¶print(sum) ¦ 10
Challenge: Reverse String ¦ ~reversed()~ flips any sequence of characters. ¦ let s = "abc"¶print(String(s.reversed())) ¦ cba
Challenge: Fibonacci ¦ Each number is the sum of the two before it. ¦ var a = 0¶var b = 1¶for _ in 1...6 {¶    print(a)¶    (a, b) = (b, a + b)¶} ¦ 0¶1¶1¶2¶3¶5`);
})();
