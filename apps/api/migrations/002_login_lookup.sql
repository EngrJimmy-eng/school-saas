-- Lets the login route find one user by exact email before a school is known.
CREATE POLICY login_lookup ON users
  FOR SELECT
  USING (email = nullif(current_setting('app.login_email', true), ''));
