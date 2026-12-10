
CREATE TABLE EMP(
    ST_ID INT PRIMARY KEY,
    ST_NAME VARCHAR(20) NOT NULL,
    ST_CO VARCHAR(20) NOT NULL
);


INSERT INTO EMP
VALUES
(1,'RAM','BCA','RAM@KK'),
(2,'SHNIDEV','MCA','SHNIDEV@KK')

ALTER TABLE EMP DROP COLUMN EMAIL


ALTER TABLE EMP ADD COLUMN EMAIL VARCHAR(15) NOT NULL UNIQUE;
TRUNCATE TABLE EMP;


SELECT * FROM EMP;
DROP TABLE EMP1;
CREATE TABLE EMP1(
    ST_ID INT PRIMARY KEY,
    ST_NAME VARCHAR(20) NOT NULL,
    ST_CO VARCHAR(20) NOT NULL,
	EMAIL VARCHAR(15) NOT NULL UNIQUE
	
);

INSERT INTO EMP1 
SELECT * FROM EMP WHERE ST_ID = 2;

SELECT * FROM EMP1;

SELECT * FROM students;

CREATE TABLE students (
    student_id 	SERIAL 			PRIMARY KEY,
    first_name 	VARCHAR(50) 	NOT NULL,
    last_name 	VARCHAR(50) 	NOT NULL,
    email 		VARCHAR(100) 	UNIQUE,
    phone 		CHAR(10),
    age 		SMALLINT 		CHECK (age >= 5 AND age <= 100),
    city 		VARCHAR(50) 	DEFAULT 'Unknown',
    marks 		NUMERIC(5, 2),
    gender 		TEXT 			CHECK (gender IN ('M', 'F', 'Other')),
    is_active 	BOOLEAN 		DEFAULT TRUE,
    created_at 	TIMESTAMPTZ 	DEFAULT NOW()
);



INSERT INTO students
(first_name, last_name, email, phone, age, city, marks, gender, is_active)
VALUES
('Rahul', 'Sharma', 'rahul@gmail.com', '9876543210', 21, 'Lucknow', 85.50, 'M', TRUE),
('Priya', 'Verma', 'priya@gmail.com', '9876543211', 22, 'Kanpur', 92.00, 'F', TRUE),
('Amit', 'Singh', 'amit@gmail.com', '9876543212', 20, 'Delhi', 78.50, 'M', TRUE),
('Sneha', 'Gupta', 'sneha@gmail.com', '9876543213', 23, 'Noida', 88.75, 'F', TRUE),
('Vikas', 'Yadav', 'vikas@gmail.com', '9876543214', 24, 'Lucknow', 67.00, 'M', TRUE),
('Anjali', 'Mishra', 'anjali@gmail.com', '9876543215', 21, 'Varanasi', 95.25, 'F', TRUE),
('Rohit', 'Kumar', 'rohit@gmail.com', '9876543216', 22, 'Agra', 73.50, 'M', TRUE),
('Neha', 'Pandey', 'neha@gmail.com', '9876543217', 20, 'Prayagraj', 89.00, 'F', TRUE),
('Karan', 'Malhotra', 'karan@gmail.com', '9876543218', 25, 'Gurugram', 81.50, 'M', TRUE),
('Pooja', 'Tiwari', 'pooja@gmail.com', '9876543219', 23, 'Kanpur', 91.75, 'F', TRUE);


SELECT * FROM students;

-- INSERT INTO tableName() values()
-- INSERT INTO tableName() values()()()()
-- INSERT INTO tableName values()()()()

CREATE TABLE STUDENTS1 AS SELECT * FROM STUDENTS;
SELECT * FROM students1;
-- UPADATE STUDENTS1 SET city='Delhi',phone='1234567890' WHERE STUDENT_ID=5; 

SELECT * FROM students1;

DELETE  FROM STUDENTS1 WHERE STUDENT_ID = 10;




INSERT INTO STUDENTS1
VALUES
(10,'Anjali', 'Mishra', 'anjali@gmail.com', '9876543215', 21, 'Varanasi', 95.25, 'F', TRUE),
(11,'Rohit', 'Kumar', 'rohit@gmail.com', '9876543216', 22, 'Agra', 73.50, 'M', TRUE),
(12,'Neha', 'Pandey', 'neha@gmail.com', '9876543217', 20, 'Prayagraj', 89.00, 'F', TRUE),
(13,'Karan', 'Malhotra', 'karan@gmail.com', '9876543218', 25, 'Gurugram', 81.50, 'M', TRUE),
(14,'Pooja', 'Tiwari', 'pooja@gmail.com', '9876543219', 23, 'Kanpur', 91.75, 'F', TRUE);


SELECT   DISTINCT student_id,city,first_name FROM students1;
SELECT  city,first_name FROM students1;

SELECT  first_name, marks,city AS home_town ,student_id
FROM students1
-- WHERE city ='Kanpur' OR city ='Lucknow' OR city='Delhi'
WHERE first_name LIKE '%r%'
ORDER BY marks DESC
-- LIMIT 1 OFFSET 1;







SELECT 
count(*) AS count_of_Columnbs,
SUM(marks) AS total_marks,
MIN(marks) AS MIN_marks,
MAX(marks) AS MAX_marks,
ROUND(AVG(marks),2) AS AVG_marks
FROM students1;

-- STRINGS  FUNCTION-----

SELECT 
LOWER(first_name),
UPPER(first_name)
FROM
students1;










