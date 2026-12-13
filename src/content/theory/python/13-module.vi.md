---
title: Module & thư viện
summary: Dùng lại code có sẵn với import — random, math, datetime — và cài thêm thư viện bằng pip.
chapter: Chương 4 · Viết chương trình thật
concept: modules
minutes: 7
---

## Đừng phát minh lại bánh xe

Python có sẵn hàng trăm **module** (file code người khác đã viết) cho đủ thứ việc. Bạn chỉ cần `import` là dùng được.

```python run
import math

print(math.sqrt(16))     # 4.0 — căn bậc hai
print(math.pi)           # 3.14159...
print(math.ceil(4.2))    # 5   — làm tròn lên
```

## Ba cách import

```python run
import random                    # 1. cả module
print(random.randint(1, 6))

from math import sqrt, pi        # 2. lấy vài thứ cần dùng
print(sqrt(25), pi)

import datetime as dt            # 3. đặt tên ngắn
print(dt.date.today())
```

## Các module hay dùng

| Module | Dùng để | Ví dụ |
| --- | --- | --- |
| `random` | số ngẫu nhiên, bốc thăm | `random.choice(ds)` |
| `math` | toán học | `math.sqrt(x)` |
| `datetime` | ngày giờ | `datetime.date.today()` |
| `time` | đo thời gian, tạm dừng | `time.sleep(1)` |
| `os` | làm việc với thư mục, file | `os.listdir()` |
| `json` | đọc/ghi dữ liệu JSON | `json.dumps(d)` |
| `csv` | file bảng tính CSV | `csv.reader(f)` |

## Ví dụ: bốc thăm trực nhật

```python run
import random

lop = ["Minh", "Hạnh", "Huân", "Chí", "Lan"]
print("Hôm nay trực nhật:", random.choice(lop))
random.shuffle(lop)
print("Thứ tự lên bảng:", lop)
```

## Tính số ngày đến sinh nhật

```python run
from datetime import date

hom_nay = date.today()
sinh_nhat = date(hom_nay.year, 12, 25)
if sinh_nhat < hom_nay:
    sinh_nhat = date(hom_nay.year + 1, 12, 25)
print("Còn", (sinh_nhat - hom_nay).days, "ngày nữa")
```

## Tự tạo module

Mọi file `.py` đều là một module. Tạo file `cong_cu.py`:

```python title="cong_cu.py"
def chao(ten):
    return f"Chào {ten}!"
```

Rồi ở file khác cùng thư mục:

```python title="main.py"
from cong_cu import chao
print(chao("Minh"))
```

## Thư viện bên ngoài với pip

Ngoài thư viện có sẵn, cộng đồng còn viết hơn **500.000 gói** trên PyPI. Cài bằng lệnh trong Terminal:

```bash
pip install requests
```

| Thư viện | Làm được |
| --- | --- |
| `requests` | gọi API, tải dữ liệu từ web |
| `pandas` | xử lý bảng dữ liệu, Excel |
| `matplotlib` | vẽ biểu đồ |
| `pygame` | làm game 2D |
| `openpyxl` | đọc/ghi file Excel |

> [!TIP]
> Đặt tên file của bạn **khác** tên module có sẵn. Đặt file là `random.py` thì `import random` sẽ gọi nhầm file của bạn và báo lỗi khó hiểu.
