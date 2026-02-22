const Express = require("express");
const Cors = require("cors");
const Db = require("./mysql_db");

const App = Express();

App.use(Cors());
App.use(Express.json());

App.get("/", (req, res) => {
    res.send("API is running");
});

App.get("/students", (req, res) => {
    Db.query("SELECT * FROM students", (Err, Results) => {
        if (Err) {
            res.status(500).json(Err);
        } else {
            res.json(Results);
        }
    });
});

App.post("/students", (req, res) => {
    const { name, course, year } = req.body;
    Db.query(
        "INSERT INTO students (name, course, year) VALUES (?, ?, ?)",
        [name, course, year],
        (Err, Result) => {
            if (Err) {
                res.status(500).json(Err);
            } else {
                res.json({ id: Result.insertId, name, course, year });
            }
        }
    );
});

App.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { name, course, year } = req.body;
    Db.query(
        "UPDATE students SET name=?, course=?, year=? WHERE id=?",
        [name, course, year, id],
        (Err) => {
            if (Err) {
                res.status(500).json(Err);
            } else {
                res.json({ id, name, course, year });
            }
        }
    );
});

App.delete("/students/:id", (req, res) => {
    const { id } = req.params;
    Db.query(
        "DELETE FROM students WHERE id=?",
        [id],
        (Err) => {
            if (Err) {
                res.status(500).json(Err);
            } else {
                res.json({ deleted: true });
            }
        }
    );
});

App.listen(5000, () => {
    console.log("Server running on port 5000");
});