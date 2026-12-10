CREATE Table std1(
  student_id INT PRIMARY KEY,
  student_name VARCHAR(50),
  course_id INT
);

INSERT INTO std1( student_id,student_name,course_id)
VALUES
(6,'Rahul1',101),
(7,'Priya1',102),
(8,'Amit1',103),
(9,'Neha1',105),
(10,'Riya1',106);

SELECT * FROM  std1;
SELECT * FROM  course;

CREATE Table course(
  course_id INT,
  course_name VARCHAR(50)
);

INSERT INTO course( course_id,course_name)
VALUES
(101,'JAVA'),
(102,'PYTHON'),
(103,'DATA Analytics'),
(104,'MERN'),
(106,'AWS');



-- join -----

-----INNER JOIN----
SELECT  s.student_id,s.student_name,cs.course_name
FROM std1 s
INNER JOIN course cs
ON s.course_id=cs.course_id
WHERE s.course_id=101;


--LEFT JOIN---
SELECT  s.student_id,s.student_name,cs.course_name
FROM std1 s
LEFT JOIN course cs
ON s.course_id=cs.course_id;


--RIGHT JOIN---
SELECT  s.student_id,s.student_name,cs.course_name
FROM std1 s
RIGHT JOIN course cs
ON s.course_id=cs.course_id;

---FULL OUTER JOIN--
SELECT  s.student_id,s.student_name,cs.course_name
FROM std1 s
FULL JOIN course cs
ON s.course_id=cs.course_id;


--CROSS JOIN---
SELECT  s.student_id,s.student_name,cs.course_name
FROM std1 s
CROSS JOIN course cs;

---self join--
CREATE TABLE IF NOT EXISTS employee (
    emp_id SERIAL PRIMARY KEY,
	empname VARCHAR(10) NOT NULL,
	mangerid INT  
);

INSERT INTO employee
(empname,mangerid)
VALUES
('A',1),
('B',1),
('C',2),
('D',2),
('E',2),
('F',4);

SELECT e.emp_id,e.empname,e.empname
FROM employee e 
JOIN employee m
ON e.mangerid = m.emp_id;


SELECT cs.course_name,s.student_id,s.student_name
FROM std1 s
JOIN course cs
ON s.course_id = cs.course_id
GROUP BY cs.course_name;





