---
title: Methods & a first look at classes
summary: Write static methods, pass parameters, return values and create your first class.
concept: functions
minutes: 8
---

## Static methods

In Java, functions are called **methods** and always live inside a class:

```java
public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    static boolean isLeapYear(int year) {
        return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));           // 5
        System.out.println(isLeapYear(2024));    // true
    }
}
```

Shape: `static returnType methodName(type param) { ... }`. Use `void` when nothing is returned.

## Overloading

Same name, different parameters — Java picks the matching version:

```java
static int add(int a, int b) { return a + b; }
static double add(double a, double b) { return a + b; }
static int add(int a, int b, int c) { return a + b + c; }
```

## Your first class: a cookie cutter

A **class** is like a cookie cutter; each **object** is a cookie made with it:

```java
class Student {
    String name;
    double score;

    Student(String name, double score) {   // constructor
        this.name = name;
        this.score = score;
    }

    String grade() {
        return score >= 8 ? "Excellent" : score >= 6.5 ? "Good" : "Average";
    }
}

public class Main {
    public static void main(String[] args) {
        Student minh = new Student("Minh", 8.5);
        Student hanh = new Student("Hạnh", 7.0);
        System.out.println(minh.name + ": " + minh.grade());
        System.out.println(hanh.name + ": " + hanh.grade());
    }
}
```

> [!TIP]
> This is the door to **object-oriented programming (OOP)** — Java's biggest strength. Next up: encapsulation, inheritance, polymorphism and abstraction.

> [!NOTE]
> Java naming: classes in **PascalCase** (`Student`), variables and methods in **camelCase** (`grade`, `averageScore`).
