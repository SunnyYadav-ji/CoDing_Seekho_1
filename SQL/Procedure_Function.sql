CREATE TABLE accounts (
    account_id INT PRIMARY KEY,
    account_holder VARCHAR(50),
    balance NUMERIC(12, 2)
);


INSERT INTO accounts VALUES
(1001, 'Rahul', 20000),
(1002, 'Priya', 10000),
(1003, 'Amit', 15000);


CREATE OR REPLACE PROCEDURE PN (
    sender_id INT,
    receiver_id INT,
	amount   NUMERIC(12,2)
)
language plpgsql
AS $$
  DECLARE  get_balance NUMERIC;
BEGIN 
  SELECT balance ,TRUE 
  INTO get_balance
  FROM accounts 
  WHERE sender_id = account_id ;
  
 IF get_balance >= amount THEN 
   UPDATE  accounts SET balance =balance - amount WHERE  account_id= sender_id;
   UPDATE  accounts SET balance =balance + amount WHERE  account_id=receiver_id;
 ELSE 
  RAISE EXCEPTION 'INSUFFICIENT AMOUNT';
  END IF;

END;
$$

CALL PN(1001,1003,10000);

SELECT * FROM accounts;


CREATE OR REPLACE PROCEDURE pn_insert (
    id INT,
    name  varchar(50)
	bal  NUMERIC(12,2)
)
language plpgsql
AS $$
BEGIN 
   INSERT INTO accounts(
    account_id, account_holder, balance)
	values
	(id,name,bal)
   

END;
$$


CREATE OR REPLACE FUNCTION fun (
    id INT
    
)
returns varchar(50);
language plpgsql
AS $$
 DECLARE holder_name VARCAHR(50);
BEGIN 

 SELECT account_holder INTO holder_name
 FROM accounts;
 return holder_name;
   
END;
$$

SELECT * FROM accounts
WHERE account_holder = fun(1001);
