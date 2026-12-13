CI/CD with GitHub Actions: Build Safe Software Delivery Pipelines — Lesson 40: Partial failures
Resource: partial_failure_demo.py
Purpose: Reproduce the interrupted-rollout example locally with Python's built-in SQLite support.

Save this code as partial_failure_demo.py, then run: python3 partial_failure_demo.py
On Windows, if Python is available through the launcher, run: py partial_failure_demo.py

import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, status TEXT NOT NULL)")
con.executemany(
    "INSERT INTO orders (id, status) VALUES (?, ?)",
    [(101, "pending"), (102, "pending")],
)
con.commit()


def old_read(order_id):
    row = con.execute(
        "SELECT status FROM orders WHERE id = ?", (order_id,)
    ).fetchone()
    status = row[0]
    if status not in ("pending", "shipped"):
        raise ValueError(f"unsupported status: {status}")
    return f"order {order_id}: {status}"


print("Before migration:", old_read(101))
con.execute("ALTER TABLE orders ADD COLUMN review_note TEXT")
con.commit()
print("After migration:", old_read(101))

con.execute(
    "UPDATE orders SET status = ?, review_note = ? WHERE id = ?",
    ("held_for_review", "manual review", 101),
)
con.commit()
print("Rollout interrupted: one instance remains old")
print("Rows:", con.execute("SELECT id, status FROM orders ORDER BY id").fetchall())
print(
    "Old health probe:",
    "ok" if con.execute("SELECT 1").fetchone()[0] == 1 else "failed",
)
print("Old read 102:", old_read(102))
try:
    print("Old read 101:", old_read(101))
except ValueError as error:
    print("Old read 101:", error)
con.close()

Verified course plan date: 2026-11-04