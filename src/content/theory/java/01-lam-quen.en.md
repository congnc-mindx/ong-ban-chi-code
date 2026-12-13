---
title: Meet Java & your first program
summary: Where Java is used, why everything lives in a class and how to print to the screen.
concept: intro
minutes: 6
---

## Java is all around you

Android apps, banking systems, big e-commerce sites, even the original **Minecraft** — all written in Java. Its famous motto is *"Write once, run anywhere"*: Java runs on the **JVM** virtual machine, so the same code works on Windows, macOS and Linux.

## Your first program

```java title="Main.java"
public class Main {
    public static void main(String[] args) {
        System.out.println("Hi, I'm Chí Code!");
        System.out.println(2 + 3);
    }
}
```

## Explained

| Part | Meaning |
| --- | --- |
| `public class Main` | all Java code lives in a **class**; its name matches the file `Main.java` |
| `public static void main(String[] args)` | where the program starts |
| `System.out.println(...)` | print, then a new line |
| `System.out.print(...)` | print **without** a new line |

> [!WARN]
> Java is **case-sensitive**: `System` isn't `system`, `String` isn't `string`. Wrong capitalisation is an instant error.

## Running it

```bash
javac Main.java
java Main
```

> [!TIP]
> Beginners can use **IntelliJ IDEA Community** (free) or VS Code with the "Extension Pack for Java". Press ▶ to run — no commands needed.

## Comments

```java
// One-line comment
/* Multi-line comment */
```
