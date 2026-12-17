export function migration({ dialect }) {
  const pg = dialect === "postgresql";
  return `
 CREATE TABLE departments (id INT PRIMARY KEY);
 CREATE TABLE employees (
 id INT PRIMARY KEY,
 dept INT,
 salary DECIMAL(10,2) DEFAULT 0,
 obsolete TEXT,
 CONSTRAINT positive CHECK (salary >= 0 AND salary < 100000),
 CONSTRAINT department_fk FOREIGN KEY (dept) REFERENCES departments(id)
 );
 CREATE INDEX by_department ON employees (dept DESC);
 ALTER TABLE employees ADD COLUMN email VARCHAR(80);
 ALTER TABLE employees RENAME COLUMN dept TO department_id;
 ALTER TABLE employees DROP COLUMN obsolete;
 ALTER TABLE employees ${pg ? "ALTER COLUMN email TYPE" : "MODIFY COLUMN email"} VARCHAR(120);
 ALTER TABLE employees ALTER COLUMN salary SET DEFAULT 12;
 ALTER TABLE employees RENAME TO staff;
 CREATE UNIQUE INDEX staff_email ON staff (email)${pg ? " WHERE email IS NOT NULL" : ""};
 TRUNCATE TABLE staff;
 `;
}
export function objects({ dialect }) {
  const pg = dialect === "postgresql";
  return `
 ${
   pg
     ? `CREATE TYPE mood AS ENUM ('happy', 'sad');
 CREATE DOMAIN price AS NUMERIC(10,2) NOT NULL CHECK (VALUE >= 0);
 CREATE SEQUENCE order_ids AS bigint START WITH 5 INCREMENT BY 2 NO CYCLE;
 CREATE TABLE inventory (id int, cost price, state mood);`
     : `CREATE TABLE inventory (id int, cost DECIMAL(10,2), state ENUM('happy','sad'));`
 }
 CREATE VIEW priced_items AS SELECT id, cost FROM inventory WHERE cost > 0;
 DROP VIEW priced_items;
 DROP TABLE inventory;
 ${pg ? "DROP SEQUENCE order_ids; DROP DOMAIN price; DROP TYPE mood;" : ""}`;
}
