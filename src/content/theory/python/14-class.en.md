---
title: Classes & objects (OOP basics)
summary: Bundle data and actions into a "mould" to create many similar objects.
chapter: Chapter 4 · Real programs
concept: classes
minutes: 9
---

## Moulds and cakes

A **class** is a cake mould. Each **object** is a cake made with it: same shape, but the filling can differ.

Take a `Student` class: every student has a **name and score** (data — *attributes*) and can **introduce themselves and get a grade** (actions — *methods*).

```python run
class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def introduce(self):
        print(f"I'm {self.name}, score {self.score}")

    def grade(self):
        if self.score >= 8:
            return "Excellent"
        return "Good" if self.score >= 6.5 else "Average"

minh = Student("Minh", 8.5)
hanh = Student("Hạnh", 7)
minh.introduce()
print(hanh.name, "→", hanh.grade())
```

## Explained

| Part | Meaning |
| --- | --- |
| `class Student:` | declares the mould, named in **PascalCase** |
| `__init__` | the constructor, runs automatically for each new object |
| `self` | "this object" — always the first parameter |
| `self.name = name` | attaches data to the object |
| `Student("Minh", 8.5)` | makes a new cake from the mould |

> [!NOTE]
> `self` is like the word "me": when Minh calls `introduce()`, `self` is Minh; when Hạnh calls it, `self` is Hạnh.

## Changing an object's state

```python run
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough money!")
        else:
            self.balance -= amount

    def __str__(self):
        return f"{self.owner}: {self.balance:,}"

acc = Account("Chí", 100000)
acc.deposit(50000)
acc.withdraw(300000)
acc.withdraw(20000)
print(acc)
```

`__str__` decides how the object looks when you `print()` it.

## Inheritance: child moulds reuse the parent

```python run
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def introduce(self):
        print(f"{self.name} says: {self.sound()}")

class Cat(Animal):
    def sound(self):
        return "Meow"

class Dog(Animal):
    def sound(self):
        return "Woof"

for pet in [Cat("Mimi"), Dog("Lu")]:
    pet.introduce()
```

`Cat` and `Dog` **inherit** everything from `Animal` and only rewrite what's different.

> [!TIP]
> When should you use a class? When you have **many things of the same kind**, each with its own data but the same actions: game characters, shop products, user accounts.
