-- +goose Up
CREATE TABLE calculations (
    id BIGSERIAL PRIMARY KEY,
    a DOUBLE PRECISION,
    b DOUBLE PRECISION,
    operator VARCHAR(10),
    result DOUBLE PRECISION,
    execution_time BIGINT,
    created_at TIMESTAMP
);

-- +goose Down
DROP TABLE calculations;