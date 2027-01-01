-- School A: Friedel Kropfs
SET app.school_id = '11111111-1111-1111-1111-111111111111';

INSERT INTO schools (id, name, plan)
VALUES ('11111111-1111-1111-1111-111111111111', 'Friedel Kropfs', 'standard');

INSERT INTO users (school_id, name, email, password_hash, role) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Chiamaka Obison', 'chiamakaobison1960@yahoo.com', 'placeholder', 'admin'),
  ('11111111-1111-1111-1111-111111111111', 'Mr. Bello', 'teacher@greenfield.test', 'placeholder', 'teacher');

INSERT INTO students (school_id, name, class_name) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Chidi Eze', 'JSS 1A'),
  ('11111111-1111-1111-1111-111111111111', 'Amina Yusuf', 'JSS 1A'),
  ('11111111-1111-1111-1111-111111111111', 'Tunde Ade', 'JSS 2B');

-- School B: Riverdale College
SET app.school_id = '22222222-2222-2222-2222-222222222222';

INSERT INTO schools (id, name, plan)
VALUES ('22222222-2222-2222-2222-222222222222', 'Riverdale College', 'free');

INSERT INTO users (school_id, name, email, password_hash, role) VALUES
  ('22222222-2222-2222-2222-222222222222', 'Grace Mensah', 'admin@riverdale.test', 'placeholder', 'admin');

INSERT INTO students (school_id, name, class_name) VALUES
  ('22222222-2222-2222-2222-222222222222', 'Kofi Boateng', 'Year 7'),
  ('22222222-2222-2222-2222-222222222222', 'Zainab Musa', 'Year 8');

-- School C: Brilliant Christian School
SET app.school_id = '44444444-4444-4444-4444-444444444444';

INSERT INTO schools (id, name, plan)
VALUES ('44444444-4444-4444-4444-444444444444', 'Brilliant Christian School', 'free');

INSERT INTO users (school_id, name, email, password_hash, role) VALUES
  ('44444444-4444-4444-4444-444444444444', 'Christian Onu', 'chriso@gmail.com', 'placeholder', 'admin');

INSERT INTO students (school_id, name, class_name) VALUES
  ('44444444-4444-4444-4444-444444444444', 'Emeka Okoro', 'Primary 5A'),
  ('44444444-4444-4444-4444-444444444444', 'Ifeoma Nwosu', 'Primary 5A'),
  ('44444444-4444-4444-4444-444444444444', 'Ikenna Ndu', 'Primary 6B'),
  ('44444444-4444-4444-4444-444444444444', 'Obinna Kalu', 'Primary 6B'),
  ('44444444-4444-4444-4444-444444444444', 'Samuel Jackson', 'Primary 6C');

\ir academics_seed.sql
