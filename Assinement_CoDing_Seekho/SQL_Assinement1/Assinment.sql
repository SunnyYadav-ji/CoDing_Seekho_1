CREATE DATABASE school_db;

\c school_db;



CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    gender VARCHAR(10),
    city VARCHAR(50),
    enrollment_date DATE
);

INSERT INTO students
(name, age, gender, city, enrollment_date)
VALUES
('Aarav Sharma', 17, 'Male', 'Delhi', '2023-04-01'),
('Priya Gupta', 16, 'Female', 'Mumbai', '2023-04-03'),
('Rahul Verma', 18, 'Male', 'Delhi', '2022-06-15'),
('Sneha Patel', 15, 'Female', 'Lucknow', '2023-07-20'),
('Amit Singh', 17, 'Male', 'Jaipur', '2022-09-10'),
('Divya Nair', 16, 'Female', 'Chennai', '2023-01-05'),
('Karan Mehta', 18, 'Male', 'Delhi', '2021-11-22'),
('Anjali Yadav', 15, 'Female', 'Lucknow', '2023-03-18'),
('Vikram Joshi', 17, 'Male', 'Mumbai', '2022-08-30'),
('Neha Tiwari', 16, 'Female', 'Delhi', '2023-05-14');


CREATE TABLE subjects (
    subject_id SERIAL PRIMARY KEY,
    subject_name VARCHAR(100) NOT NULL,
    teacher_name VARCHAR(100),
    max_marks INT
);


INSERT INTO subjects
(subject_name, teacher_name, max_marks)
VALUES
('Mathematics', 'Mr. Rajesh Kumar', 100),
('Science', 'Mrs. Sunita Sharma', 100),
('English', 'Mr. Anil Verma', 80),
('History', 'Mrs. Pooja Mishra', 80),
('Computer', 'Mr. Deepak Singh', 100);



CREATE TABLE grades (
    grade_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id),
    subject_id INT REFERENCES subjects(subject_id),
    marks_obtained INT,
    exam_date DATE
);

INSERT INTO grades
(student_id, subject_id, marks_obtained, exam_date)
VALUES
(1, 1, 88, '2024-03-10'),
(1, 2, 72, '2024-03-11'),
(1, 3, 65, '2024-03-12'),
(1, 4, 70, '2024-03-13'),
(1, 5, 91, '2024-03-14'),
(2, 1, 92, '2024-03-10'),
(2, 2, 78, '2024-03-12'),
(2, 3, 75, '2024-03-12'),
(2, 4, 68, '2024-03-14'),
(2, 5, 95, '2024-03-14'),
(3, 1, 65, '2024-03-10'),
(3, 2, 55, '2024-03-11'),
(3, 3, 60, '2024-03-12'),
(3, 4, 52, '2024-03-13'),
(3, 5, 72, '2024-03-14'),
(4, 1, 80, '2024-03-10'),
(4, 2, 75, '2024-03-11'),
(4, 3, 70, '2024-03-12'),
(4, 4, 62, '2024-03-13'),
(4, 5, 88, '2024-03-14'),
(5, 1, 45, '2024-03-10'),
(5, 2, 50, '2024-03-11'),
(5, 3, 55, '2024-03-12'),
(5, 4, 48, '2024-03-13'),
(5, 5, 60, '2024-03-14'),
(6, 1, 80, '2024-03-10'),
(6, 2, 74, '2024-03-11'),
(6, 3, 68, '2024-03-12'),
(6, 4, 63, '2024-03-13'),
(6, 5, 90, '2024-03-14'),
(7, 1, 91, '2024-03-10'),
(7, 2, 85, '2024-03-11'),
(7, 3, 77, '2024-03-12'),
(7, 4, 72, '2024-03-13'),
(7, 5, 96, '2024-03-14'),
(8, 1, 33, '2024-03-10'),
(8, 2, 40, '2024-03-11'),
(8, 3, 45, '2024-03-12'),
(8, 4, 38, '2024-03-13'),
(8, 5, 55, '2024-03-14'),
(9, 1, 68, '2024-03-10'),
(9, 2, 63, '2024-03-11'),
(9, 3, 70, '2024-03-12'),
(9, 4, 55, '2024-03-13'),
(9, 5, 78, '2024-03-14'),
(10, 1, 95, '2024-03-10'),
(10, 2, 90, '2024-03-11'),
(10, 3, 82, '2024-03-12'),
(10, 4, 75, '2024-03-13'),
(10, 5, 99, '2024-03-14');