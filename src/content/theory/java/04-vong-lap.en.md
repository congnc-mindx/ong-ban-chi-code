---
title: Loops, arrays & ArrayList
summary: Repeat with for, for-each and while, and store lists in arrays or an ArrayList.
concept: loops
minutes: 7
---

## for and while

```java
for (int i = 1; i <= 5; i++) {
    System.out.println("Round " + i);
}

int n = 1234, count = 0;
while (n > 0) {
    n /= 10;
    count++;
}
System.out.println(count + " digits");
```

## Arrays

Fixed size, indexed from **0**:

```java
int[] scores = {7, 9, 6, 8, 10};
System.out.println(scores[0]);       // 7
System.out.println(scores.length);   // 5

int total = 0;
for (int s : scores) {   // for-each: visit every item
    total += s;
}
System.out.println("Average: " + (double) total / scores.length);
```

## ArrayList: a stretchy list

```java
import java.util.ArrayList;

ArrayList<String> subjects = new ArrayList<>();
subjects.add("Maths");
subjects.add("Computing");
subjects.add("English");
subjects.remove("Maths");

for (String s : subjects) {
    System.out.println(s);
}
System.out.println(subjects.size() + " subjects left");
```

| Task | Array | ArrayList |
| --- | --- | --- |
| Get an item | `a[i]` | `list.get(i)` |
| Count items | `a.length` | `list.size()` |
| Add an item | not possible | `list.add(x)` |

> [!NOTE]
> `ArrayList` only holds **objects**, so whole numbers are `ArrayList<Integer>` (not `int`).

> [!WARN]
> Reading `scores[5]` on a 5-item array throws `ArrayIndexOutOfBoundsException`. Valid indexes are 0 to `length - 1`.
