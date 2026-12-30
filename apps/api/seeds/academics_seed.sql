DO $$
DECLARE
  sid uuid;
  sess uuid;
BEGIN
  FOREACH sid IN ARRAY ARRAY[
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222222',
    '44444444-4444-4444-4444-444444444444'
  ]::uuid[]
  LOOP
    PERFORM set_config('app.school_id', sid::text, true);

    INSERT INTO academic_sessions (school_id, name, starts_on, ends_on, is_current)
    VALUES (sid, '2026/2027', '2026-09-14', '2027-07-23', true)
    ON CONFLICT (school_id, name) DO NOTHING;

    SELECT id INTO sess FROM academic_sessions WHERE name = '2026/2027';

    INSERT INTO terms (school_id, session_id, name, starts_on, ends_on, is_current) VALUES
      (sid, sess, 'First Term', '2026-09-14', '2026-12-18', false),
      (sid, sess, 'Second Term', '2027-01-11', '2027-04-02', true),
      (sid, sess, 'Third Term', '2027-04-26', '2027-07-23', false)
    ON CONFLICT (school_id, session_id, name) DO NOTHING;

    INSERT INTO classes (school_id, name)
    SELECT DISTINCT sid, class_name FROM students
    ON CONFLICT (school_id, name) DO NOTHING;

    UPDATE students s SET class_id = c.id
    FROM classes c
    WHERE c.name = s.class_name AND s.class_id IS NULL;
  END LOOP;
END $$;
