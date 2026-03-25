const db = require("../db");

// CREATE
exports.createStudent = (req, res) => {
  const { name, age } = req.body;
  db.query("INSERT INTO students (name, age) VALUES (?, ?)",
    [name, age],
    (err, result) => {
      if (err) throw err;
      res.send("Student Added");
    });
};

// READ
exports.getStudents = (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};

// UPDATE
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;

  db.query(
    "UPDATE students SET name=?, age=? WHERE id=?",
    [name, age, id],
    (err) => {
      if (err) throw err;
      res.send("Student Updated");
    }
  );
};

// DELETE
exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM students WHERE id=?", [id], (err) => {
    if (err) throw err;
    res.send("Student Deleted");
  });
};