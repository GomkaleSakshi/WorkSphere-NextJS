BEGIN;

UPDATE tasks
SET status = 'Completed'
WHERE id = 2;

COMMIT;