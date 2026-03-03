-- +goose Up
TRUNCATE TABLE calculations;
ALTER TABLE calculations
    DROP COLUMN a,
    DROP COLUMN b,
    DROP COLUMN operator;
ALTER TABLE calculations
    ADD COLUMN expression VARCHAR(255);

-- +goose Down
ALTER TABLE calculations
    DROP COLUMN expression;
ALTER TABLE calculations
    ADD COLUMN a DOUBLE PRECISION,
    ADD COLUMN b DOUBLE PRECISION,
    ADD COLUMN operator VARCHAR(10);