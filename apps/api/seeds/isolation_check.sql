\echo '--- Acting as Greenfield (school A) ---'
SET app.school_id = '11111111-1111-1111-1111-111111111111';
SELECT name, class_name FROM students ORDER BY name;

\echo '--- Acting as Riverdale (school B) ---'
SET app.school_id = '22222222-2222-2222-2222-222222222222';
SELECT name, class_name FROM students ORDER BY name;

\echo '--- No school set ---'
RESET app.school_id;
SELECT count(*) AS visible_students FROM students;

\echo '--- School A tries to insert into school B ---'
SET app.school_id = '11111111-1111-1111-1111-111111111111';
INSERT INTO students (school_id, name, class_name)
VALUES ('22222222-2222-2222-2222-222222222222', 'Intruder', 'X');
